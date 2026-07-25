import React, { createContext, useContext, useEffect, useState } from 'react';

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('yatri_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    localStorage.setItem('yatri_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWishlist = (item) => {
    const exists = wishlist.some(i => i.id === item.id);
    if (exists) {
      setWishlist(wishlist.filter(i => i.id !== item.id));
      showToast(`Removed "${item.name}" from Wishlist`);
    } else {
      setWishlist([...wishlist, item]);
      showToast(`Added "${item.name}" to Wishlist! ❤️`);
    }
  };

  const isSaved = (id) => wishlist.some(i => i.id === id);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, isSaved, toastMessage, showToast }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);
