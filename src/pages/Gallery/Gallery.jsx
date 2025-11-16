import Header from "../../components/Header/Header.jsx";
import "./Gallery.scss";
import {RowsPhotoAlbum} from "react-photo-album";
import "react-photo-album/rows.css";
import photos from "./photos";

function Gallery() {

    return (
        <div className="workspace">
            <Header/>
            <div className="">
                <RowsPhotoAlbum
                    photos={photos}
                />
            </div>
        </div>
    );
}

export default Gallery;