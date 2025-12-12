import "../css/home.css";
import foto from "../img/perfil.jpg";

export function Home() {
return (
<div className="page home">
<div className="card intro-card">
<h1 className="title">Presentación</h1>
<img src={foto} alt="Foto de perfil" className="profile-img"/>
<p>
Hola, soy <strong>Jose Delgado</strong> Actualmente trabajo en Unipar como técnico de sistemas.
En mi labor, realizo tareas relacionadas con el soporte técnico, la solución de problemas tecnológicos y el acompañamiento a usuarios, demostrando responsabilidad, disposición para aprender y una actitud orientada al servicio..
</p>

</div>
</div>
);
}