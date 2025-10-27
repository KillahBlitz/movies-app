import LandingPage from "./LandingPage";
import IndiceGeneros from "./Generos/IndicesGeneros";

const rutas = [
    { path: '/', componente: LandingPage, exact: true },
    { path: '/generos', componente: IndiceGeneros }
]

export default rutas;