const Footer = () => {
    return ( 
        <footer className="footer">
         <div className="footer-content">
            <p className="footer-copy">
                 &copy; {new Date().getFullYear()} Tracy Platform. All rights reserved.
            </p>
           <div className="col-md-3">
             <ul className="footer-links">
                <li><a href="/aboutus">About us</a></li>
                <li><a href="/homecomponent">Services</a></li>
            </ul>
           </div>
            <div className="footer-contact col-md-3">
                <p>Email: mwanikitracy14@thesafespace.com</p>
                <p>Phone: +254 759 432 080</p>
                <p>Loaction: Nairobi,Kenya</p>
            </div>
         </div>
        </footer>
     );
}
 
export default Footer;