import ListadoPeliculas from './Peliculas/ListadoPeliculas';
import { landigPageDTO, pelicula } from './Peliculas/peliculas.model';
import React, {useEffect, useState} from 'react';


export default function LangingPage() {
const [peliculas, setPeliculas] = useState<landigPageDTO>({})

const peliculasEnCartelera: pelicula[] = [
    {
        id: 1,
        titulo: 'Fight Club',
        poster: 'https://m.media-amazon.com/images/I/51v5ZpFyaFL._AC_SY445_.jpg'
    },
    {
        id: 2,
        titulo: 'The Dark Knight',
        poster: 'https://moviepostermexico.com/cdn/shop/products/dark_knight_ver5_xxlg_1024x1024@2x.jpg?v=1571176658'
    },
    {
        id: 3,
        titulo: 'Inception',
        poster: 'https://moviepostermexico.com/cdn/shop/products/inception_ver2_xxlg_1024x1024@2x.jpg?v=1574870710'
    }
]

const proximosEstrenos: pelicula[] = [
    {
        id: 4,
        titulo: 'Bullet Train',
        poster: 'https://moviepostermexico.com/cdn/shop/products/bullet_train_ver18_xxlg_540x.jpg?v=1660783217'
    },
    {
        id: 5,
        titulo: 'Black Adam',
        poster: 'https://moviepostermexico.com/cdn/shop/products/191234647_285209313290280_5326304829863394642_n_1024x1024@2x.jpg?v=1622846547'
    },
    {
        id: 6,
        titulo: 'The Batman',
        poster: 'https://moviepostermexico.com/cdn/shop/products/batman_ver3_xxlg_1024x1024@2x.jpg?v=1634749050'
    }
]

useEffect(() => {
const timerid = setTimeout(() => {
    setPeliculas({
    enCartelera: peliculasEnCartelera,
    proximosEstrenos: proximosEstrenos
    })
}, 500);

return () => clearTimeout(timerid);
})

    return (
        <>
            <h3>En Cartelera</h3>
            <ListadoPeliculas peliculas={peliculas.enCartelera}/>

            <h3>Proximos Estrenos</h3>
            <ListadoPeliculas peliculas={peliculas.proximosEstrenos}/>    
        </>
    )
}