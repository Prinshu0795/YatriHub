"""Non-writing end-to-end checks on a built site. GPS positions and local prices are simulated."""
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
from os import environ

base=environ.get('TEST_URL','http://127.0.0.1:8081')
Path(".local").mkdir(exist_ok=True)
def check(browser,width):
    errors=[]
    context=browser.new_context(viewport={"width":width,"height":870},permissions=["geolocation"],geolocation={"latitude":26.75,"longitude":75.79,"accuracy":20})
    page=context.new_page()
    page.set_default_timeout(20000)
    page.on("pageerror",lambda e:errors.append(str(e)))
    bybutton=lambda name:page.get_by_role("button",name=name,exact=True).first
    link=lambda name:page.get_by_role("link",name=name,exact=True).first
    def layout():
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"),page.url
        assert not errors,errors
    try:
        route=base+"/journey?from=de-g1273294&to=ja-g1269515"
        page.goto(route,wait_until="domcontentloaded")
        expect(page.locator(".trip-alert").first).to_contain_text("Hawa Mahal",timeout=40000)
        bybutton("Keep offline").click()
        expect(bybutton("Available offline")).to_be_visible()
        layout()
        bybutton("Open travel assistant").click()
        page.get_by_label("Ask Yatri",exact=True).fill("Delhi to Jaipur for 5 days")
        bybutton("Send question").click()
        expect(page.locator(".chat-bot").last).to_contain_text("5 day")
        page.get_by_label("Ask Yatri",exact=True).fill("What can I visit in Ooty?")
        bybutton("Send question").click()
        expect(page.locator(".chat-bot").last).to_contain_text("Ooty Lake",timeout=20000)
        bybutton("My budget").click()
        expect(page.locator(".chat-bot").last).to_contain_text("Jaipur")
        bybutton("Emergency help").click()
        expect(page.locator(".chat-bot").last).to_contain_text("112")
        bybutton("Close travel assistant").click()
        link("Safety & prices").click()
        page.locator(".leaflet-container").wait_for()
        bybutton("Enable radar").click()
        expect(page.locator(".safety-banner")).to_contain_text("Radar on")
        context.set_geolocation({"latitude":26.924,"longitude":75.82672,"accuracy":12})
        expect(page.locator(".radar-alert")).to_contain_text("Free rides")
        bybutton("Dismiss proximity alert").click()
        bybutton("Stop radar").click()
        layout()
        page.wait_for_timeout(1300)
        page.screenshot(path=f".local/safety{width}.png")
        page.locator(".leaflet-container").click(position={"x":115,"y":160})
        bybutton("Report a scam").click()
        expect(page.locator(".report-form")).to_be_visible()
        bybutton("Cancel").click()
        page.route("**/api/prices?*",lambda route:route.fulfill(json={"cab":{"count":5,"average":20}}))
        link("Fair prices").click()
        page.get_by_label("Quoted price (₹)").fill("400")
        page.get_by_label("Distance (km)").fill("10")
        expect(page.locator(".quote-result")).to_contain_text("Possible overcharge")
        page.get_by_label("Quoted price (₹)").fill("200")
        expect(page.locator(".quote-result")).to_contain_text("At or below")
        layout()
        link("Get help").click()
        expect(page.locator('.call-list a[href="tel:112"]')).to_have_count(1)
        expect(page.locator(".call-list")).to_contain_text("Rajasthan")
        layout()
        bybutton("Use my location once").click()
        expect(page.locator(".lookup").first.locator("a").first).to_have_attribute("href","https://www.google.com/maps/search/?api=1&query=Police%20stations%20near%2026.924%2C75.82672")
        context.set_offline(True)
        page.goto(route,wait_until="domcontentloaded")
        expect(page.locator("h1")).to_contain_text("Offline travel kit")
        expect(page.locator("main")).to_contain_text("Hawa Mahal")
        expect(page.locator("main")).to_contain_text("Free rides")
        expect(page.locator(".call-list")).to_contain_text("112")
        page.screenshot(path=f".local/offline{width}.png")
        layout()
        cached=page.evaluate("async()=> (await Promise.all((await caches.keys()).map(async k=>(await (await caches.open(k)).keys()).map(req=>req.url)))).flat()")
        assert cached and not any('/api/' in u or 'openstreetmap.org' in u for u in cached)
        bybutton("Remove from device").click()
        bybutton("Remove kit").click()
        expect(page.locator("main")).to_contain_text("No offline trip yet")
        print("Safety, offline, radar, assistant and pricing passed",width)
    except Exception:
        print(errors)
        page.screenshot(path=f".local/safetyerr{width}.png")
        raise
    finally:
        context.close()

with sync_playwright() as p:
    browser=p.chromium.launch()
    for w in (1280,390):check(browser,w)
    browser.close()
