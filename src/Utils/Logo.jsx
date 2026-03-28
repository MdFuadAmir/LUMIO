// import image1 from "../assets/logo/textlogo.png"
import image2 from "../assets/logo/darktext.png"
import { Link } from "react-router";

const Logo = () => {
    return (
        <Link to={'/'} className="">
            <img src={image2} alt="" className="w-24 cursor-pointer hover:scale-110 duration-300"/>
        </Link>
    );
};

export default Logo;