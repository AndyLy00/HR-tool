import {Link, useLocation} from 'react-router-dom';
import {useSelector} from "react-redux";
import "./Header.scss";
import { BsSearch } from "react-icons/bs";
import { BsBellFill } from "react-icons/bs";

function Header() {
    const user = useSelector(state => state.user);
    const location = useLocation();
    const pathNames = location.pathname.split('/').filter((x) => x);
    const splitCamelCase = (text) => {
        return text
            .replace(/([a-z])([A-Z])/g, '$1 $2')
            .replace(/([A-Z])([A-Z][a-z])/g, '$1 $2')
            .replace(/[-_]/g, ' ')
            .replace(/\b\w/g, (char) => char.toUpperCase());
    };
    const today = new Date();
    const formattedDate = `${String(today.getDate()).padStart(2, '0')} ${String(today.getMonth() + 1).padStart(2, '0')} ${today.getFullYear()}`;

    return (
        <div className="header">
            <div className="header__left">
                {pathNames.length > 0 ? (
                    <div className="header__location">
                        {pathNames.map((name, index) => {
                            const routeTo = '/' + pathNames.slice(0, index + 1).join('/');
                            return (
                                <span key={index}>
                            {index !== 0 && ' > '}
                                    <Link to={routeTo}>{splitCamelCase(name)}</Link>
                        </span>
                            );
                        })}
                    </div>
                ) : <div className="header__location">
                    Hey {user.name}
                </div>}

                <div className="header__date">
                    {formattedDate}
                </div>

            </div>
            <div className="header__right">
                <div className="headerSearch">
                        <div className="headerSearch__icon"><BsSearch color="#B9BBBE"/></div>
                        <div className="headerSearch__line"></div>
                        <input className="headerSearch__input" placeholder="Type there..."></input>
                </div>
                <div className="headerNotifications">
                    <div className="headerNotifications__icon"><BsBellFill color="#B9BBBE"/></div>
                    <div className="headerNotifications__newAlert"></div>
                </div>
            </div>

        </div>
    );
}

export default Header;