import { useState } from 'react'
import Word from './assets/word.png'
import PDF from './assets/pdf.png'
import Andres from './assets/andres.png'
import Axpo from './assets/axpo.png'
import Cepsa from './assets/cepsa.png'
import Bristol from './assets/bristol.png'
import Ibm from './assets/ibm.png'
import Astrazeneca from './assets/astrazeneca.png'
import Bt from './assets/bt.png'
import Mediaset from './assets/mediaset.png'
import './App.css'

export default function App() {
    return (
        <div className="bg-gray-100">
            <header className="header flex items-center justify-center gap-8">
                <img className="w-32 h-32 rounded-full " src={Andres} alt="Andrés Espejo" />
                <div className="flex flex-col justify-center text-center">
                    <h1 className="name font-bold text-blue-500">Andrés Espejo Hales</h1>
                    <p className="">Modern Workplace / M365 & Intune Engineer</p>
                </div>
            </header>

            <main className="content">

                <section className="border border-gray-300 rounded-xl px-6 py-3 pb-6 bg-white">

                    <h5 className="mb-2 text-2xl font-semibold tracking-tight text-heading">Sobre Mi:</h5>
                    <p>
                        <span className="text-sm">Soy un ingeniero de Modern Workplace especializado en Intune, gobernanza Microsoft 365 y automatización con PowerShell y Python. Diseño soluciones end-to-end, seguras y orientadas al usuario, que simplifican procesos y mejoran la adopción.</span>
                    </p>
                    <br />
                    <span className=" text-sm font-semibold mt-1">Alto nivel de inglés: <span className='font-normal'>Educación primaria completada en un colegio bilingüe.</span></span>
                    <br />
                    <span className="text-sm font-semibold mt-1">Fecha Nacimiento:<span className='font-normal'> 05/10/1980</span></span>

                </section>

                <section className="border border-gray-300 rounded-xl px-6 py-3 pb-6 bg-white">
                    <h5 className="mb-4 text-2xl font-semibold tracking-tight text-heading">Habilidades:</h5>
                    <div className="text-sm flex justify-between w-full gap-8">
                        <div className="flex flex-col gap-2">
                            <div className="flex items-center gap-2">
                                <span className="min-w-[110px]">Intune / M365:</span>
                                <div className="flex gap-2">
                                    {[...Array(5)].map((_, i) => (
                                        <svg
                                            key={i}
                                            viewBox="0 0 32 32"
                                            className={`w-5 h-5 ${i === 4 ? 'text-gray-300' : 'text-gray-600'}`}
                                            fill="currentColor"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <polygon points="16 22 7 28 11 18 2 12 12 12 16 2 20 12 30 12 21 18 25 28" />
                                        </svg>
                                    ))}
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="min-w-[110px]">PowerShell:</span>
                                <div className="flex gap-2">
                                    {[...Array(5)].map((_, i) => (
                                        <svg
                                            key={i}
                                            viewBox="0 0 32 32"
                                            className={`w-5 h-5 ${i === 4 ? 'text-gray-300' : 'text-gray-600'}`}
                                            fill="currentColor"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <polygon points="16 22 7 28 11 18 2 12 12 12 16 2 20 12 30 12 21 18 25 28" />
                                        </svg>
                                    ))}
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="min-w-[110px]">Python:</span>
                                <div className="flex gap-2">
                                    {[...Array(5)].map((_, i) => (
                                        <svg
                                            key={i}
                                            viewBox="0 0 32 32"
                                            className={`w-5 h-5 ${i === 3 || i === 4 ? 'text-gray-300' : 'text-gray-600'}`}
                                            fill="currentColor"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <polygon points="16 22 7 28 11 18 2 12 12 12 16 2 20 12 30 12 21 18 25 28" />
                                        </svg>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col gap-2">
                            <div className="flex items-center gap-2">
                                <span className="min-w-[90px]">Teams :</span>
                                <div className="flex gap-2">
                                    {[...Array(5)].map((_, i) => (
                                        <svg
                                            key={i}
                                            viewBox="0 0 32 32"
                                            className={`w-5 h-5 ${i === 3 || i === 4 ? 'text-gray-300' : 'text-gray-600'}`}
                                            fill="currentColor"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <polygon points="16 22 7 28 11 18 2 12 12 12 16 2 20 12 30 12 21 18 25 28" />
                                        </svg>
                                    ))}
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-sm min-w-[90px]">Sharepoint:</span>
                                <div className="flex gap-2">
                                    {[...Array(5)].map((_, i) => (
                                        <svg
                                            key={i}
                                            viewBox="0 0 32 32"
                                            className={`w-5 h-5 ${i === 3 || i === 4 ? 'text-gray-300' : 'text-gray-600'}`}
                                            fill="currentColor"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <polygon points="16 22 7 28 11 18 2 12 12 12 16 2 20 12 30 12 21 18 25 28" />
                                        </svg>
                                    ))}
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="min-w-[90px]">Exchange:</span>
                                <div className="flex gap-2">
                                    {[...Array(5)].map((_, i) => (
                                        <svg
                                            key={i}
                                            viewBox="0 0 32 32"
                                            className={`w-5 h-5 ${i === 2 || i === 3 || i === 4 ? 'text-gray-300' : 'text-gray-600'}`}
                                            fill="currentColor"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <polygon points="16 22 7 28 11 18 2 12 12 12 16 2 20 12 30 12 21 18 25 28" />
                                        </svg>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col gap-2">
                            <div className="flex items-center gap-2">
                                <span className="min-w-[60px]">Azure :</span>
                                <div className="flex gap-2">
                                    {[...Array(5)].map((_, i) => (
                                        <svg
                                            key={i}
                                            viewBox="0 0 32 32"
                                            className={`w-5 h-5 ${i === 3 || i === 4 ? 'text-gray-300' : 'text-gray-600'}`}
                                            fill="currentColor"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <polygon points="16 22 7 28 11 18 2 12 12 12 16 2 20 12 30 12 21 18 25 28" />
                                        </svg>
                                    ))}
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="min-w-[60px]">React:</span>
                                <div className="flex gap-2">
                                    {[...Array(5)].map((_, i) => (
                                        <svg
                                            key={i}
                                            viewBox="0 0 32 32"
                                            className={`w-5 h-5 ${i === 3 || i === 4 ? 'text-gray-300' : 'text-gray-600'}`}
                                            fill="currentColor"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <polygon points="16 22 7 28 11 18 2 12 12 12 16 2 20 12 30 12 21 18 25 28" />
                                        </svg>
                                    ))}
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="min-w-[60px]">DevOps:</span>
                                <div className="flex gap-2">
                                    {[...Array(5)].map((_, i) => (
                                        <svg
                                            key={i}
                                            viewBox="0 0 32 32"
                                            className={`w-5 h-5 ${i === 2 || i === 3 || i === 4 ? 'text-gray-300' : 'text-gray-600'}`}
                                            fill="currentColor"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <polygon points="16 22 7 28 11 18 2 12 12 12 16 2 20 12 30 12 21 18 25 28" />
                                        </svg>
                                    ))}
                                </div>
                            </div>
                        </div>

                    </div>
                </section>

                <section className="card bg-white px-6 py-3 pb-6">
                    <h5 className="mb-0.5 text-2xl font-semibold tracking-tight text-heading">
                        Vídeo de presentación:
                    </h5>
                    <br />

                    <div className="video-wrapper">
                        <iframe
                            src="https://www.youtube.com/embed/5QIWj8qt0hI"
                            title="Vídeo de presentación de Andrés Espejo"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="w-full h-full"
                        ></iframe>
                    </div>
                </section>

                <section className="card  bg-white px-6 py-3 pb-6">
                    <h1 className="mb-2 text-2xl font-semibold tracking-tight text-heading">Carrera Profesional:</h1>
                    <div className="flex items-center justify-between gap-4 w-full">
                        <div className="flex flex-col grow">
                            <span className="font-semibold mb-1">Diciembre 2023 – Actualmente</span>
                            <span className="text-sm underline ">M365 Senior Engineer (Modern Workplace)</span>
                        </div>
                        <img src={Axpo} alt="Logo" className="object-contain" />
                    </div>
                    <br />
                    <div className="space-y-8">
                        <div>
                            <h3 className="text-sm font-bold mb-2">Modern Workplace Engineer:</h3>
                            <ul className="list-disc pl-6 space-y-1 text-sm text-gray-800">
                                <li>Configuración, despliegue y gestión de políticas, perfiles y configuraciones de dispositivos mediante <span className="font-semibold">Microsoft Intune</span>.</li>
                                <li>Desarrollo de estrategias de gestión de dispositivos alineadas con requisitos de <span className="font-semibold">seguridad y cumplimiento</span>.</li>
                                <li>Administración centralizada de dispositivos endpoint (<span className="font-semibold">PCs, portátiles, móviles y tablets</span>), garantizando eficiencia y control.</li>
                                <li>Implementación de medidas de <span className="font-semibold">seguridad proactiva</span> para proteger dispositivos ante amenazas y vulnerabilidades.</li>
                                <li>Gestión completa del <span className="font-semibold">ciclo de vida de aplicaciones</span>: instalación, actualización, retirada y cumplimiento normativo.</li>
                                <li>Resolución de <span className="font-semibold">incidencias complejas relacionadas con Intune</span> y soporte técnico de nivel avanzado.</li>
                                <li><span className="font-semibold">Documentación detallada</span> de políticas, procedimientos y configuraciones, promoviendo buenas prácticas internas.</li>
                                <li>Colaboración activa con equipos de seguridad, redes y desarrollo para asegurar integración con las iniciativas IT globales.</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-sm font-bold mb-2">Full Stack &amp; AI Development:</h3>
                            <ul className="list-disc pl-6 space-y-1 text-sm text-gray-800">
                                <li>Creación de aplicaciones web con <span className="font-semibold">React.js</span> y diseño responsive con <span className="font-semibold">Tailwind CSS</span>.</li>
                                <li>Construcción de una herramienta web para paquetización de aplicaciones en Intune, apoyada por IA.</li>
                                <li>Diseño y desarrollo de backends en <span className="font-semibold">FastAPI</span> con integración de APIs externas (e.g. Admin By Request).</li>
                                <li>Uso de <span className="font-semibold">LangChain y AI</span> para crear herramientas automatizadas y asistentes inteligentes.</li>
                                <li>Desarrollo de software para soporte de incidencias de nivel 1, <span className="font-semibold">utilizando IA</span> para guiar y agilizar la resolución.</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-sm font-bold mb-2">DevOps &amp; Azure:</h3>
                            <ul className="list-disc pl-6 space-y-1 text-sm text-gray-800">
                                <li>Implementación de pipelines de <span className="font-semibold">CI/CD en Azure</span>.</li>
                                <li>Automatización de backup de configuración de Intune mediante IntuneCD.</li>
                                <li>Gestión segura de secretos con <span className="font-semibold">Azure Key Vault</span>.</li>
                                <li>Despliegue de aplicaciones mediante <span className="font-semibold">Docker en Azure App Service</span>.</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-sm font-bold mb-2">Project Management &amp; Agile Methodology:</h3>
                            <ul className="list-disc pl-6 space-y-1 text-sm text-gray-800">
                                <li>Liderazgo de la migración de entornos desde <span className="font-semibold">SCCM a Intune</span>.</li>
                                <li>Facilitación de dailys, sprint plannings y retrospectives así como parte activa en PI plannings, colaborando con PO y PM en la definición de features.</li>
                            </ul>
                        </div>
                    </div>
                    <br />
                    <br />
                    <div className="flex items-center justify-between gap-4 w-full">
                        <div className="flex flex-col grow">
                            <span className="font-semibold mb-1">Mayo 2022 – Diciembre 2023</span>
                            <span className="text-sm underline ">Modern Workplace Engineer (80%) – Técnico de soporte (20%)</span>
                        </div>
                        <img src={Cepsa} alt="Logo" className="object-contain" />
                    </div>
                    <br />
                    <ul className="list-disc pl-6 space-y-1 text-sm text-gray-800">
                        <li>
                            Configuración y puesta a punto del entorno <span className="font-semibold">Intune</span> en <span className="font-semibold">Azure</span> para el correcto despliegue de la plataforma.
                        </li>
                        <li>
                            Encargado de la <span className="font-semibold">paquetización de software</span>.
                        </li>
                        <li>
                            Creación y mantenimiento de los perfiles de <span className="font-semibold">configuración y políticas de compliance</span>.
                        </li>
                        <li>
                            <span className="font-semibold">Registro e integración de aplicaciones</span> (AWS, Cisco, Netskope y MigrationWizard)
                        </li>
                        <li>
                            Administración de políticas de <span className="font-semibold">acceso condicional PIM</span>.
                        </li>
                        <li>
                            Programación de script para la automatización de tareas en <span className="font-semibold">PowerShell</span>.
                        </li>
                        <li>
                            Configuración de la parte móvil de la plataforma para el enrolado de dispositivos Android e iOS.
                        </li>
                        <li>
                            Configuración y despliegue de las <span className="font-semibold">políticas de seguridad</span> para Microsoft Authenticator.
                        </li>
                        <li>
                            Encargado de la documentación de todos los cambios realizados en la plataforma.
                        </li>
                        <li>
                            Soporte de N2 para las incidencias relacionadas con sistemas (<span className="font-semibold">Azure/Intune</span>)
                        </li>
                        <li>
                            Alta y configuración de permisos de usuarios/grupos en <span className="font-semibold">AD on premise</span>.
                        </li>
                        <li>
                            Administración y creación de certificados para las conexiones WiFi.
                        </li>
                        <li>
                            Generación de informes y manejo de datos para obtener el estado actual de la plataforma y despliegue de aplicaciones utilizando <span className="font-semibold">Microsoft Graph</span>.
                        </li>
                    </ul>
                    <br />
                    <br />
                    <div className="flex items-center justify-between gap-4 w-full">
                        <div className="flex flex-col grow">
                            <span className="font-semibold mb-1">Marzo 2018 – Octubre 2021</span>
                            <span className="text-sm underline ">Modern Workplace Engineer (60%) – Técnico de soporte (40%)</span>
                        </div>
                        <img src={Bristol} alt="Logo" className="object-contain" />
                    </div>
                    <br />
                    <ul className="list-disc pl-6 space-y-1 text-sm text-gray-800">
                        <li>Configuración del entorno Intune para el plataformado de equipos.</li>
                        <li>Creación de scripts en <span className="font-semibold">PowerShell</span> para la configuración remota de dispositivos.</li>
                        <li>Administración y gestión del <span className="font-semibold">AD</span> para creación de usuario, grupos y políticas.</li>
                        <li>Administración y creación de los <span className="font-semibold">SharePoint</span> departamentales.</li>
                        <li>Gestión y administración de dispositivos móviles (<span className="font-semibold">iPhone e iPad</span>) desde la plataforma Intune.</li>
                        <li>Planificación y ejecución de la migración a <span className="font-semibold">Windows 10</span> de los PCs utilizando el servicio <span className="font-semibold">Autopilot de Azure</span>.</li>
                        <li>Generación de informes y manejo de datos mediante <span className="font-semibold">Python</span> y <span className="font-semibold">SQL</span> para la generación posterior de dashboards.</li>
                    </ul>
                    <br />
                    <br />
                    <div className="flex items-center justify-between gap-4 w-full">
                        <div className="flex flex-col grow">
                            <span className="font-semibold mb-1">Julio 2008 – Febrero 2018</span>
                            <span className="text-sm underline ">Support Technician / Team Leader:</span>
                        </div>
                    </div>
                    <div className="flex items-center justify-between w-full my-8">
                        <img src={Ibm} alt="IBM" className="h-12 object-contain" />
                        <img src={Astrazeneca} alt="Astrazeneca" className="h-12 object-contain" />
                        <img src={Bt} alt="BT" className="h-12 object-contain" />
                        <img src={Mediaset} alt="Mediaset" className="h-12 object-contain" />
                    </div>
                    <ul className="list-disc pl-6 space-y-1 text-sm text-gray-800">
                        <li>
                            Durante los primeros 10 años de mi carrera profesional trabajé como técnico de soporte y líder de equipo de helpdesk para varias empresas (<span className="font-semibold">IBM, BT o AstraZeneca</span>), siendo responsable de la resolución de incidencias tanto de forma presencial como remota. Esto me ha permitido adquirir experiencia en:
                            <ul className="list-disc pl-6 mt-2 space-y-1">
                                <li>Consolas de gestión de incidencias (Remedy y ServiceNow).</li>
                                <li>Servidores Linux.</li>
                                <li>SharePoint.</li>
                            </ul>
                        </li>
                    </ul>
                    <br />
                </section>

                <section className="card  bg-white px-6 py-3 pb-6">
                    <h5 className="mb-0.5 text-xl font-semibold tracking-tight text-heading">CV y enlaces:</h5>
                    <span className="text-sm text-body">Descargar CV:</span>
                    <div className="flex gap-4 mt-4">
                        <a
                            href="/Andres_Espejo_Hales-CV.pdf"
                            download
                            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-xl p-4 bg-white cursor-pointer"
                        >
                            <img src={PDF} alt="PDF" className="w-6 h-6" />
                            <span>PDF</span>
                        </a>
                        <a
                            href="/Andres_Espejo_Hales-CV.docx"
                            download
                            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-xl p-4 bg-white cursor-pointer"
                        >
                            <img src={Word} alt="Word" className="w-6 h-6" />
                            <span>Word</span>
                        </a>
                    </div>
                    <br />
                    <ul className="links">
                        <li>
                            <a
                                href="https://www.linkedin.com/in/andr%C3%A9s-espejo-hales/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                LinkedIn Profile
                            </a>
                        </li>
                        <li>
                            <a href="mailto:hola@andresespejo.com">
                                hola@andresespejo.com
                            </a>
                        </li>
                    </ul>
                </section>
            </main>
            <footer className="footer">
                <small>© {new Date().getFullYear()} Andrés Espejo</small>
            </footer>
        </div>
    );
}
