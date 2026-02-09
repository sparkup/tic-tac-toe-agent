import React from "react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-line">
        Handcrafted with
        <img
          src="data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='utf-8'?%3e%3csvg%20width='18px'%20height='18px'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M12%205.881C12.981%204.729%2014.484%204%2016.05%204C18.822%204%2021%206.178%2021%208.95C21%2012.3492%2017.945%2015.1195%2013.3164%2019.3167L13.305%2019.327L12%2020.515L10.695%2019.336L10.6595%2019.3037C6.04437%2015.1098%203%2012.3433%203%208.95C3%206.178%205.178%204%207.95%204C9.516%204%2011.019%204.729%2012%205.881Z'%20fill='%237c5cff'%20/%3e%3c/svg%3e"
          alt="heart"
          className="mx-1 footer-heart"
        />
        in Lyon, France
      </div>
      <div className="footer-copy mt-1">
        All rights reserved © {new Date().getFullYear()}
      </div>
    </footer>
  );
}
