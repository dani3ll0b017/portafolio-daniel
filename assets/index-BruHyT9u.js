(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})(),document.querySelector(`#app`).innerHTML=`
<nav class="navbar">
    <div class="logo">Daniel Lobo</div>

    <ul class="menu">
        <li><a href="#">Inicio</a></li>
        <li><a href="#sobre">Sobre mí</a></li>
        <li><a href="#habilidades">Habilidades</a></li>
        <li><a href="#proyectos">Proyectos</a></li>
        <li><a href="#contacto">Contacto</a></li>
    </ul>
</nav>

<header class="hero">
    <h1>Daniel Alejandro Lobo</h1>
    <p>Estudiante de Ingeniería en Sistemas</p>
    <a href="#proyectos" class="btn">Ver Proyectos</a>
</header>

<section id="sobre" class="sobre">
    <h2>Sobre Mí</h2>

    <p>
        Soy estudiante de Ingeniería en Sistemas en la Universidad Católica de Honduras.
        Me apasiona el desarrollo web, el desarrollo de software y las bases de datos.
        Mi objetivo es seguir aprendiendo nuevas tecnologías y desarrollar soluciones innovadoras.
    </p>
</section>

<section id="habilidades" class="habilidades">

    <h2>Habilidades</h2>

    <div class="cards">

        <div class="card">
            <h3>HTML5</h3>
            <p>Estructuración de sitios web.</p>
        </div>

        <div class="card">
            <h3>CSS3 / LESS</h3>
            <p>Diseño moderno y adaptable.</p>
        </div>

        <div class="card">
            <h3>JavaScript</h3>
            <p>Interactividad y lógica.</p>
        </div>

        <div class="card">
            <h3>C#</h3>
            <p>Aplicaciones de escritorio.</p>
        </div>

        <div class="card">
            <h3>MySQL</h3>
            <p>Bases de datos relacionales.</p>
        </div>

        <div class="card">
            <h3>Git & GitHub</h3>
            <p>Control de versiones.</p>
        </div>

    </div>

</section>

<section id="proyectos" class="proyectos">

    <h2>Proyectos</h2>

    <div class="cards">

        <div class="card">
            <h3>Hotel Fortuna</h3>
            <p>Sitio web desarrollado con HTML, LESS y Vite.</p>
        </div>

        <div class="card">
            <h3>Control de Alumnos</h3>
            <p>Aplicación móvil desarrollada en Android Studio.</p>
        </div>

        <div class="card">
            <h3>Formulario de Usuarios</h3>
            <p>Aplicación desarrollada en Visual Studio con C#.</p>
        </div>

    </div>

</section>

<section id="contacto" class="contacto">

    <h2>Contacto</h2>

    <p>📧 daniellobo104@yahoo.com</p>

    <p>📍 Tegucigalpa, Distrito Central, Honduras</p>

</section>

<footer>

    <p>© 2026 Daniel Alejandro Lobo | Portafolio Personal</p>

</footer>
`;