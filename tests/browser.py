"""Local end-to-end smoke test. Install Playwright and Chromium first."""
from uuid import uuid4
from os import environ
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright, expect

base = environ.get("TEST_URL", "http://127.0.0.1:8081")
if urlparse(base).hostname not in ("localhost", "127.0.0.1"):
    raise ValueError("Use a local test server")
Path(".local").mkdir(exist_ok=True)

def check(browser, width):
    page = browser.new_page(viewport={"width": width, "height": 850})
    page.set_default_timeout(5000)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    email = f"{uuid4()}@example.com"
    password = str(uuid4())
    button = lambda title: page.get_by_role("button", name=title, exact=True).first
    link = lambda title: page.get_by_role("link", name=title, exact=True).first
    field = lambda name: page.get_by_label(name, exact=True).first

    def layout():
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        assert not errors, errors

    try:
        page.goto(base, wait_until="networkidle")
        button("Next destination").click()
        expect(page.locator(".slider a")).to_contain_text("Jaipur")
        field("Source").fill("Delhi")
        page.locator(".choices button").first.click()
        field("Destination").fill("Jaipur")
        page.locator(".choices button").first.click()
        page.locator(".when > button").click()
        page.locator(".rdp-button_next").click()
        page.locator(".rdp-day_button").nth(2).click()
        page.locator(".rdp-day_button").nth(4).click()
        button("Done").click()
        page.locator(".people > button").click()
        button("Add traveller").click()
        page.keyboard.press("Escape")
        button("Plan trip").click()
        expect(page.locator("h1")).to_contain_text("Delhi → Jaipur")
        expect(page.locator(".sights")).to_contain_text("Hawa Mahal")
        expect(page.locator(".advisory")).to_contain_text("Rajasthan Police")
        before=page.locator(".estimate").inner_text()
        page.locator(".modes button").nth(1).click()
        button("Budget").click()
        assert page.locator(".estimate").inner_text() != before
        layout()
        page.screenshot(path=f".local/route{width}.png")
        link("Build itinerary").click()
        expect(page.locator("h1")).to_have_text("Jaipur itinerary")
        expect(page.locator(".day")).to_have_count(3)
        expect(field("Travellers")).to_have_value("3")
        layout()
        page.screenshot(path=f".local/plan{width}.png")
        field("Day 1 stop 1").fill("Morning walk")
        link("Saved").click()
        button("Keep editing").click()
        expect(field("Day 1 stop 1")).to_have_value("Morning walk")
        button("Add day").click()
        page.locator(".day").last.get_by_text("Add stop").click()
        field("Day 4 stop 1").fill("Dinner")
        page.locator("textarea").fill("Pack light")
        button("Save trip").click()
        button("New to YatriHub? Create account").click()
        field("Name").fill("Test Traveller")
        field("Email address").fill(email)
        field("Password").fill(password)
        button("Create account").click()
        page.wait_for_url("**/trips/*")
        page.reload()
        expect(field("Day 4 stop 1")).to_have_value("Dinner")
        expect(page.locator(".editor aside")).to_contain_text("Delhi → Jaipur")
        expect(page.locator(".editor aside")).to_contain_text("Bus")
        expect(page.locator("textarea")).to_have_value("Pack light")
        button("Remove day 4").click()
        button("Confirm").click()
        button("Move down").click()
        button("Save changes").click()
        expect(button("Saved")).to_be_visible()
        page.reload()
        expect(field("Day 1 stop 2")).to_have_value("Morning walk")
        link("Destinations").click()
        field("Search destinations").fill("Taj Mahal")
        expect(page.locator(".card")).to_have_count(1)
        button("Save Agra").click()
        expect(button("Unsave Agra")).to_be_visible()
        link("Saved").click()
        page.locator(".card a").first.click()
        expect(page.locator("h1")).to_have_text("Agra")
        layout()
        page.screenshot(path=f".local/detail{width}.png")
        button("Unsave Agra").click()
        expect(button("Save Agra")).to_be_visible()
        button("Test Traveller").click()
        button("Sign out").click()
        expect(page.locator("header .signin")).to_have_text("Sign in")
        button("Sign in").click()
        field("Email address").fill(email)
        field("Password").fill(password)
        page.locator("dialog .primary").click()
        expect(button("Test Traveller")).to_be_visible()
        link("My trips").click()
        page.locator(".trip-row").first.click()
        button("Delete trip").click()
        button("Confirm").click()
        expect(page.locator("h2")).to_have_text("Your first trip starts here")
        button("Test Traveller").click()
        button("Delete account").click()
        field("Password").fill(password)
        button("Delete permanently").click()
        expect(page.locator("header .signin")).to_have_text("Sign in")
        layout()
        print("Passed",width)
    except Exception:
        page.screenshot(path=f".local/error{width}.png")
        print(errors)
        raise
    finally:
        page.close()

with sync_playwright() as p:
    chromium=p.chromium.launch()
    for width in (1280,390):
        check(chromium,width)
    chromium.close()
