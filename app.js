// LÓGICA GENERAL - UNIFOOD (index.html, iniciarsesion.html, registro.html, prestudiante.html, pestudiante.html, festudiante.html, peestudiante.html)

function leerRespaldoNombre(clave) {
    try {
        const data = window.name ? JSON.parse(window.name) : {};
        return Object.prototype.hasOwnProperty.call(data, clave) ? data[clave] : null;
    } catch (e) {
        return null;
    }
}

function guardarRespaldoNombre(clave, valor) {
    try {
        const data = window.name ? JSON.parse(window.name) : {};
        data[clave] = valor;
        window.name = JSON.stringify(data);
    } catch (e) {
        // Ignorar si no se puede escribir window.name
    }
}

function leerStorage(clave) {
    try {
        const valor = localStorage.getItem(clave);
        return valor !== null ? valor : leerRespaldoNombre(clave);
    } catch (e) {
        return leerRespaldoNombre(clave);
    }
}

function guardarStorage(clave, valor) {
    guardarRespaldoNombre(clave, valor);
    try {
        localStorage.setItem(clave, valor);
    } catch (e) {
        // Ignorar si el navegador bloquea localStorage
    }
}

document.addEventListener("DOMContentLoaded", () => {
    // =========================================================================
    // 1. CARRUSEL AUTOMÁTICO EN index.html ("¿Qué puedes hacer?")
    // =========================================================================
    const carruselElement = document.getElementById("carruselQueHacer");
    const indicadores = document.querySelectorAll("#indicadoresCarrusel button");

    if (carruselElement && typeof bootstrap !== "undefined") {
        new bootstrap.Carousel(carruselElement, {
            interval: 3500,
            ride: "carousel",
            pause: "hover"
        });

        carruselElement.addEventListener("slid.bs.carousel", (evento) => {
            indicadores.forEach((punto, index) => {
                if (index === evento.to) {
                    punto.classList.remove("bg-secondary", "opacity-50");
                    punto.classList.add("bg-dark");
                } else {
                    punto.classList.remove("bg-dark");
                    punto.classList.add("bg-secondary", "opacity-50");
                }
            });
        });
    }

    // Función auxiliar para alternar estilos entre los botones de rol
    function activarEstiloBoton(botonActivo, botonInactivo) {
        if (!botonActivo || !botonInactivo) return;

        botonActivo.style.backgroundColor = "#E65100";
        botonActivo.classList.add("text-white", "fw-bold", "shadow-sm");
        botonActivo.classList.remove("text-dark", "bg-transparent", "border-0");

        botonInactivo.style.backgroundColor = "transparent";
        botonInactivo.classList.remove("text-white", "fw-bold", "shadow-sm");
        botonInactivo.classList.add("text-dark", "bg-transparent", "border-0");
    }

    // =========================================================================
    // 2. LÓGICA DE iniciarsesion.html
    // =========================================================================
    const btnRolEstudiante = document.getElementById("btnRolEstudiante");
    const btnRolAdmin = document.getElementById("btnRolAdmin");
    const loginTipoUsuario = document.getElementById("loginTipoUsuario");
    let rolLoginActual = "estudiante";

    if (btnRolEstudiante && btnRolAdmin) {
        btnRolEstudiante.addEventListener("click", () => {
            rolLoginActual = "estudiante";
            if (loginTipoUsuario) loginTipoUsuario.value = "estudiante";
            activarEstiloBoton(btnRolEstudiante, btnRolAdmin);
        });

        btnRolAdmin.addEventListener("click", () => {
            rolLoginActual = "administrador_local";
            if (loginTipoUsuario) loginTipoUsuario.value = "administrador_local";
            activarEstiloBoton(btnRolAdmin, btnRolEstudiante);
        });
    }

    const toggleLoginPass = document.getElementById("toggleLoginPass");
    const loginPassword = document.getElementById("loginPassword");

    if (toggleLoginPass && loginPassword) {
        toggleLoginPass.addEventListener("click", () => {
            const esPassword = loginPassword.type === "password";
            loginPassword.type = esPassword ? "text" : "password";
            toggleLoginPass.innerHTML = esPassword
                ? '<i class="bi bi-eye-slash"></i>'
                : '<i class="bi bi-eye"></i>';
        });
    }

    const formSignIn = document.getElementById("formSignIn");
    if (formSignIn) {
        formSignIn.addEventListener("submit", (e) => {
            e.preventDefault();

            guardarStorage("unifood_rol", rolLoginActual);

            if (rolLoginActual === "estudiante") {
                window.location.href = "prestudiante.html";
            } else {
                alert("¡Sesión iniciada como Administrador de Local!");
            }
        });
    }

    // =========================================================================
    // 3. LÓGICA DE registro.html
    // =========================================================================
    const btnRegRolEstudiante = document.getElementById("btnRegRolEstudiante");
    const btnRegRolAdmin = document.getElementById("btnRegRolAdmin");
    const formRegistroEstudiante = document.getElementById("formRegistroEstudiante");
    const formRegistroAdmin = document.getElementById("formRegistroAdmin");

    function mostrarFormularioRegistro(rol) {
        if (rol === "estudiante") {
            activarEstiloBoton(btnRegRolEstudiante, btnRegRolAdmin);
            formRegistroEstudiante?.classList.remove("d-none");
            formRegistroAdmin?.classList.add("d-none");
        } else {
            activarEstiloBoton(btnRegRolAdmin, btnRegRolEstudiante);
            formRegistroAdmin?.classList.remove("d-none");
            formRegistroEstudiante?.classList.add("d-none");
        }
    }

    btnRegRolEstudiante?.addEventListener("click", () => mostrarFormularioRegistro("estudiante"));
    btnRegRolAdmin?.addEventListener("click", () => mostrarFormularioRegistro("administrador_local"));

    if (formRegistroEstudiante) {
        formRegistroEstudiante.addEventListener("submit", (e) => {
            e.preventDefault();
            const inputUsuario = formRegistroEstudiante.querySelector('input[type="text"]');
            if (inputUsuario && inputUsuario.value.trim() !== "") {
                guardarStorage("unifood_usuario", inputUsuario.value.trim());
            }
            alert("Cuenta de Estudiante registrada. Redirigiendo a Iniciar Sesión...");
            window.location.href = "iniciarsesion.html";
        });
    }

    if (formRegistroAdmin) {
        formRegistroAdmin.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Cuenta de Administrador de Local registrada. Redirigiendo a Iniciar Sesión...");
            window.location.href = "iniciarsesion.html";
        });
    }

    // =========================================================================
    // 4. LÓGICA DE prestudiante.html, pestudiante.html, festudiante.html y peestudiante.html
    // =========================================================================
    const saludoEstudiante = document.getElementById("saludoEstudiante");
    if (saludoEstudiante) {
        const nombreGuardado = (leerStorage("unifood_usuario") || "").trim();
        saludoEstudiante.textContent = `¡Hola! ${nombreGuardado || "estudiante"}`;
    }

    // Filtros
    const rangoPrecio = document.getElementById("rangoPrecio");
    const valorPrecioMax = document.getElementById("valorPrecioMax");
    const btnAplicarFiltros = document.getElementById("btnAplicarFiltros");
    const btnLimpiarFiltros = document.getElementById("btnLimpiarFiltros");
    const inputBuscarPlato = document.getElementById("inputBuscarPlato");
    const selectCategoria = document.getElementById("selectCategoria");
    const selectCalificacion = document.getElementById("selectCalificacion");

    if (rangoPrecio && valorPrecioMax) {
        rangoPrecio.addEventListener("input", () => {
            valorPrecioMax.textContent = `$${parseFloat(rangoPrecio.value).toFixed(2)}`;
        });
    }

    function filtrarPlatos() {
        const tarjetas = document.querySelectorAll(".tarjeta-plato");
        const texto = (inputBuscarPlato?.value || "").toLowerCase().trim();
        const cat = selectCategoria?.value || "";
        const ratingMin = parseFloat(selectCalificacion?.value || "0");
        const precioMax = parseFloat(rangoPrecio?.value || "999");

        tarjetas.forEach((card) => {
            const nombre = (card.dataset.nombre || "").toLowerCase();
            const categoria = card.dataset.categoria || "";
            const precio = parseFloat(card.dataset.precio || "0");
            const rating = parseFloat(card.dataset.rating || "0");

            const coincideTexto = texto === "" || nombre.includes(texto);
            const coincideCat = cat === "" || categoria === cat;
            const coincidePrecio = precio <= precioMax;
            const coincideRating = rating >= ratingMin;

            if (coincideTexto && coincideCat && coincidePrecio && coincideRating) {
                card.classList.remove("d-none");
            } else {
                card.classList.add("d-none");
            }
        });
    }

    btnAplicarFiltros?.addEventListener("click", filtrarPlatos);

    btnLimpiarFiltros?.addEventListener("click", () => {
        if (inputBuscarPlato) inputBuscarPlato.value = "";
        if (selectCategoria) selectCategoria.value = "";
        if (selectCalificacion) selectCalificacion.value = "";
        if (rangoPrecio) rangoPrecio.value = "15";
        if (valorPrecioMax) valorPrecioMax.textContent = "$15.00";
        filtrarPlatos();
    });

    // Botón Comparar
    const btnCompararPlatos = document.getElementById("btnCompararPlatos");
    if (btnCompararPlatos) {
        btnCompararPlatos.addEventListener("click", () => {
            const visibles = [...document.querySelectorAll(".tarjeta-plato:not(.d-none)")];
            if (visibles.length === 0) {
                alert("No hay platos visibles para comparar.");
                return;
            }
            const resumen = visibles.map((el) => {
                const t = el.querySelector(".plato-titulo")?.textContent || "";
                const p = el.querySelector(".plato-precio")?.textContent || "";
                return `• ${t}: ${p}`;
            }).join("\n");
            alert(`Comparación de platos disponibles:\n\n${resumen}`);
        });
    }

    // Modal Confirmar Pedido al dar clic en Reservar
    let precioUnitarioActual = 0;
    const selectCantidad = document.getElementById("selectCantidad");
    const cantidadTotalTexto = document.getElementById("cantidadTotalTexto");

    function actualizarTotalPedido() {
        const cant = parseInt(selectCantidad?.value || "1", 10);
        const total = (precioUnitarioActual * cant).toFixed(2);
        if (cantidadTotalTexto) cantidadTotalTexto.textContent = `$${total}`;
    }

    document.querySelectorAll(".btn-reservar").forEach((btn) => {
        btn.addEventListener("click", () => {
            const local = btn.dataset.local || "nombre_local";
            const plato = btn.dataset.plato || "nombre_plato";
            const desc = btn.dataset.desc || "Descripcion_plato";
            const precio = parseFloat(btn.dataset.precio || "0");
            const stock = btn.dataset.stock || "--";
            const categoria = btn.dataset.categoria || "Categoría";
            const imagen = btn.dataset.imagen || "";

            precioUnitarioActual = precio;

            const elLocal = document.getElementById("pedidoNombreLocal");
            const elPlato = document.getElementById("pedidoNombrePlato");
            const elDesc = document.getElementById("pedidoDescripcionPlato");
            const elPrecio = document.getElementById("pedidoPrecioUnitario");
            const elStock = document.getElementById("pedidoStockPlato");
            const elCat = document.getElementById("pedidoCategoriaPlato");

            if (elLocal) elLocal.textContent = local;
            if (elPlato) elPlato.textContent = plato;
            if (elDesc) elDesc.textContent = desc;
            if (elPrecio) elPrecio.textContent = `$${precio.toFixed(2)}`;
            if (elStock) elStock.textContent = `Stock: ${stock}`;
            if (elCat) elCat.textContent = categoria;

            const imgEl = document.getElementById("pedidoImagenPlato");
            if (imgEl && imagen) imgEl.src = imagen;

            if (selectCantidad) selectCantidad.value = "1";
            const nombreComp = document.getElementById("nombreComprobante");
            if (nombreComp) nombreComp.textContent = "";

            actualizarTotalPedido();
        });
    });

    selectCantidad?.addEventListener("change", actualizarTotalPedido);

    // Subir comprobante
    const btnSubirComprobante = document.getElementById("btnSubirComprobante");
    const inputComprobante = document.getElementById("inputComprobante");
    const nombreComprobante = document.getElementById("nombreComprobante");

    if (btnSubirComprobante && inputComprobante) {
        btnSubirComprobante.addEventListener("click", () => inputComprobante.click());
        inputComprobante.addEventListener("change", () => {
            if (inputComprobante.files && inputComprobante.files[0] && nombreComprobante) {
                nombreComprobante.textContent = `Comprobante adjunto: ${inputComprobante.files[0].name}`;
            }
        });
    }

    // Favoritos persistentes
    const CLAVE_FAVORITOS = "unifood_favoritos";

    function obtenerFavoritosGuardados() {
        try {
            const raw = leerStorage(CLAVE_FAVORITOS);
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed : [];
        } catch (e) {
            return [];
        }
    }

    function guardarFavoritos(lista) {
        guardarStorage(CLAVE_FAVORITOS, JSON.stringify(lista));
    }

    const favoritos = obtenerFavoritosGuardados();
    const listaFavoritos = document.getElementById("listaFavoritos");
    const contenedorFavLocales = document.getElementById("contenedorFavoritosLocales");
    const contenedorFavComidas = document.getElementById("contenedorFavoritosComidas");

    function sincronizarCorazones() {
        document.querySelectorAll(".btn-favorito").forEach((btnFav) => {
            const titulo = btnFav.dataset.titulo || "";
            const tipo = btnFav.dataset.tipo || "item";
            const icono = btnFav.querySelector("i");
            const existe = favoritos.some((item) => item.titulo === titulo && item.tipo === tipo);
            if (icono) {
                icono.classList.toggle("bi-heart-fill", existe);
                icono.classList.toggle("bi-heart", !existe);
            }
        });
    }

    function renderizarFavoritos() {
        if (listaFavoritos) {
            if (favoritos.length === 0) {
                listaFavoritos.innerHTML = '<li class="list-group-item text-muted small">Aún no has marcado platos o locales como favoritos.</li>';
            } else {
                listaFavoritos.innerHTML = favoritos
                    .map((f) => `<li class="list-group-item d-flex justify-content-between align-items-center"><span class="fw-semibold">${f.titulo}</span><span class="badge rounded-pill" style="background-color: #FFF3E0; color: #E65100;">${f.tipo}</span></li>`)
                    .join("");
            }
        }

        if (contenedorFavLocales) {
            const locales = favoritos.filter((f) => f.tipo === "local");
            contenedorFavLocales.innerHTML = locales.length === 0
                ? '<div class="card border rounded-4 shadow-sm bg-white"><div class="card-body p-4 text-center text-muted small">Aún no tienes locales guardados. Toca el corazón en la pantalla principal.</div></div>'
                : locales.map((loc) => `
                    <div class="card border rounded-4 shadow-sm bg-white">
                        <div class="card-body p-3">
                            <div class="d-flex align-items-start gap-3 mb-3">
                                <div class="ratio ratio-1x1 rounded-3 overflow-hidden border shadow-sm flex-shrink-0" style="width: 72px;">
                                    <img src="${loc.imagen || "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=200&q=80"}" alt="${loc.titulo}" class="w-100 h-100 object-fit-cover">
                                </div>
                                <div class="flex-grow-1">
                                    <div class="d-flex justify-content-between align-items-start mb-1">
                                        <h4 class="h6 fw-bold text-decoration-underline text-dark mb-0">${loc.titulo}</h4>
                                        <button type="button" class="btn btn-link text-danger p-0 btn-quitar-favorito" data-tipo="local" data-titulo="${loc.titulo}" aria-label="Quitar de favoritos">
                                            <i class="bi bi-heart-fill fs-4"></i>
                                        </button>
                                    </div>
                                    <p class="small text-muted mb-2">${loc.desc || "Local cercano al campus."}</p>
                                    <div class="d-flex flex-wrap gap-2">
                                        <span class="badge rounded-pill text-white" style="background-color: #212529;">${loc.estado || "Disponible: Abierto"}</span>
                                        <span class="badge rounded-pill text-bg-secondary">${loc.tiempo || "3 min"}</span>
                                    </div>
                                </div>
                            </div>
                            <a href="mestudiante.html" class="btn btn-light border w-100 fw-semibold rounded-3">VER</a>
                        </div>
                    </div>
                `).join("");
        }

        if (contenedorFavComidas) {
            const comidas = favoritos.filter((f) => f.tipo === "plato");
            contenedorFavComidas.innerHTML = comidas.length === 0
                ? '<div class="card border rounded-4 shadow-sm bg-white"><div class="card-body p-4 text-center text-muted small">Aún no tienes comidas guardadas. Toca el corazón en la pantalla principal.</div></div>'
                : comidas.map((plato) => `
                    <div class="card border rounded-4 shadow-sm bg-white">
                        <div class="card-body p-3">
                            <div class="d-flex align-items-start gap-3 mb-3">
                                <div class="ratio ratio-1x1 rounded-3 overflow-hidden border shadow-sm flex-shrink-0" style="width: 72px;">
                                    <img src="${plato.imagen || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=200&q=80"}" alt="${plato.titulo}" class="w-100 h-100 object-fit-cover">
                                </div>
                                <div class="flex-grow-1">
                                    <div class="d-flex justify-content-between align-items-start mb-1">
                                        <span class="badge rounded-pill text-bg-secondary">${plato.local || "Local"}</span>
                                        <span class="fw-bold fs-6" style="color: #E65100;">${plato.precio || ""}</span>
                                    </div>
                                    <h4 class="h6 fw-bold text-dark mb-1">${plato.titulo}</h4>
                                    <p class="small text-muted mb-2">${plato.desc || "Plato disponible en el campus."}</p>
                                    <div class="d-flex flex-wrap gap-2">
                                        <span class="badge rounded-pill text-white" style="background-color: #212529;">${plato.stock || "Disponible"}</span>
                                        <span class="badge rounded-pill text-bg-secondary">${plato.categoria || "Comida"}</span>
                                    </div>
                                </div>
                            </div>
                            <div class="d-flex align-items-center justify-content-between gap-2">
                                <a href="prestudiante.html" class="btn btn-light border fw-semibold flex-grow-1 rounded-3">Reservar</a>
                                <button type="button" class="btn btn-link text-danger p-1 btn-quitar-favorito" data-tipo="plato" data-titulo="${plato.titulo}" aria-label="Quitar comida de favoritos">
                                    <i class="bi bi-heart-fill fs-4"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                `).join("");
        }

        document.querySelectorAll(".btn-quitar-favorito").forEach((btnQuitar) => {
            btnQuitar.addEventListener("click", () => {
                const titulo = btnQuitar.dataset.titulo;
                const tipo = btnQuitar.dataset.tipo;
                const pos = favoritos.findIndex((item) => item.titulo === titulo && item.tipo === tipo);
                if (pos !== -1) {
                    favoritos.splice(pos, 1);
                    guardarFavoritos(favoritos);
                    sincronizarCorazones();
                    renderizarFavoritos();
                }
            });
        });
    }

    document.querySelectorAll(".btn-favorito").forEach((btnFav) => {
        btnFav.addEventListener("click", () => {
            const titulo = btnFav.dataset.titulo || "Elemento";
            const tipo = btnFav.dataset.tipo || "item";
            const tarjeta = btnFav.closest(".card");
            const reservarBtn = tarjeta?.querySelector(".btn-reservar");

            const datos = {
                titulo,
                tipo,
                imagen: btnFav.dataset.imagen || reservarBtn?.dataset.imagen || tarjeta?.querySelector("img")?.src || "",
                local: btnFav.dataset.local || reservarBtn?.dataset.local || tarjeta?.querySelector(".badge")?.textContent?.trim() || "",
                precio: btnFav.dataset.precio || (reservarBtn?.dataset.precio ? `$${parseFloat(reservarBtn.dataset.precio).toFixed(2)}` : ""),
                desc: btnFav.dataset.desc || reservarBtn?.dataset.desc || tarjeta?.querySelector("p")?.textContent?.trim() || "",
                stock: btnFav.dataset.stock || (reservarBtn?.dataset.stock ? `Disponible: ${reservarBtn.dataset.stock}` : ""),
                categoria: btnFav.dataset.categoria || reservarBtn?.dataset.categoria || "",
                estado: btnFav.dataset.estado || "Disponible: Abierto",
                tiempo: btnFav.dataset.tiempo || "3 min"
            };

            const idx = favoritos.findIndex((item) => item.titulo === titulo && item.tipo === tipo);
            if (idx === -1) {
                favoritos.push(datos);
            } else {
                favoritos.splice(idx, 1);
            }

            guardarFavoritos(favoritos);
            sincronizarCorazones();
            renderizarFavoritos();
        });
    });

    sincronizarCorazones();
    renderizarFavoritos();

    // Ver Local
    document.querySelectorAll(".btn-ver-local").forEach((btnVer) => {
        btnVer.addEventListener("click", () => {
            const local = btnVer.dataset.local || "Local";
            const horario = btnVer.dataset.horario || "Horario no disponible";
            alert(`${local}\nHorario de atención: ${horario}`);
        });
    });

    // =========================================================================
    // PEDIDOS PERSISTENTES (prestudiante.html <-> peestudiante.html)
    // =========================================================================
    const CLAVE_PEDIDOS = "unifood_pedidos";

    function obtenerPedidosGuardados() {
        try {
            const raw = leerStorage(CLAVE_PEDIDOS);
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed : [];
        } catch (e) {
            return [];
        }
    }

    function guardarPedidos(lista) {
        guardarStorage(CLAVE_PEDIDOS, JSON.stringify(lista));
    }

    const pedidos = obtenerPedidosGuardados();
    const listaPedidos = document.getElementById("listaPedidos");
    const listaPedidosConfirmados = document.getElementById("listaPedidosConfirmados");
    const contadorPedidosActivos = document.getElementById("contadorPedidosActivos");

    function enlazarBotonesComprobante() {
        document.querySelectorAll(".btn-ver-comprobante").forEach((btn) => {
            btn.addEventListener("click", () => {
                const setText = (id, val) => {
                    const el = document.getElementById(id);
                    if (el) el.textContent = val;
                };
                const codigo = btn.dataset.codigo || "--";
                setText("compCodigo", codigo);
                setText("compLocal", btn.dataset.local || "--");
                setText("compPlato", btn.dataset.plato || "--");
                setText("compEstado", btn.dataset.estado || "--");
                setText("compMonto", btn.dataset.monto || "$0.00");
                setText("compFecha", btn.dataset.fecha || "Hoy");
                setText("compHora", btn.dataset.hora || "--");

                const imgQR = document.getElementById("compQR");
                if (imgQR) {
                    imgQR.src = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(codigo + "-UNIFOOD-PAGO")}`;
                }
            });
        });
    }

    function renderizarPedidos() {
        if (contadorPedidosActivos) {
            contadorPedidosActivos.textContent = `${pedidos.length} ${pedidos.length === 1 ? "Activo" : "Activos"}`;
        }

        if (listaPedidos) {
            if (pedidos.length === 0) {
                listaPedidos.innerHTML = '<li class="list-group-item text-muted small">Aún no has confirmado ningún pedido.</li>';
            } else {
                listaPedidos.innerHTML = pedidos.map((p) => `
                    <li class="list-group-item">
                        <div class="fw-bold text-dark">${p.cantidad}x ${p.plato} (${p.total})</div>
                        <div class="small text-muted">Código: ${p.codigo} | Local: ${p.local} | Retiro: ${p.hora} | Pago: ${p.pago}</div>
                    </li>
                `).join("");
            }
        }

        if (listaPedidosConfirmados) {
            if (pedidos.length === 0) {
                listaPedidosConfirmados.innerHTML = `
                    <div class="card border rounded-3 shadow-sm bg-white" style="border-color: #FFE0B2 !important;">
                        <div class="card-body p-4 text-center text-muted small">
                            Aún no tienes pedidos confirmados. Reserva un plato desde la pantalla principal para ver tu comprobante aquí.
                        </div>
                    </div>
                `;
            } else {
                listaPedidosConfirmados.innerHTML = pedidos.map((p) => `
                    <div class="card border rounded-3 shadow-sm bg-white overflow-hidden" style="border-color: #FFE0B2 !important;">
                        <div class="card-body p-3">
                            <div class="d-flex align-items-start gap-3">
                                <div class="ratio ratio-1x1 rounded-3 overflow-hidden border shadow-sm flex-shrink-0" style="width: 80px;">
                                    <img src="${p.imagen || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=200&q=80"}"
                                         alt="${p.plato}" class="w-100 h-100 object-fit-cover">
                                </div>

                                <div class="flex-grow-1">
                                    <div class="d-flex align-items-center justify-content-between flex-wrap gap-1 mb-1">
                                        <span class="badge rounded-pill px-2 py-1 text-uppercase text-white fw-bold" style="background-color: #495057; font-size: 0.65rem; letter-spacing: 0.4px;">
                                            CÓDIGO: ${p.codigo}
                                        </span>
                                        <span class="badge rounded-pill px-2 py-1 text-uppercase text-white" style="background-color: #E65100; font-size: 0.65rem;">
                                            ${p.estado}
                                        </span>
                                    </div>

                                    <h3 class="h6 fw-bold text-dark mb-1">${p.cantidad}x ${p.plato}</h3>
                                    <div class="small text-muted mb-1"><i class="bi bi-shop"></i> ${p.local}</div>

                                    <div class="d-flex align-items-center justify-content-between mt-2">
                                        <div class="small text-muted">
                                            <div><i class="bi bi-clock"></i> Retiro: ${p.hora}</div>
                                            <div><i class="bi bi-calendar3"></i> ${p.fecha}</div>
                                        </div>
                                        <span class="fw-bold fs-5" style="color: #E65100;">${p.total}</span>
                                    </div>
                                </div>
                            </div>

                            <div class="border-top pt-2 mt-3 d-flex justify-content-end">
                                <button type="button"
                                        class="btn text-white fw-semibold px-3 py-2 rounded-3 btn-ver-comprobante"
                                        style="background-color: #E65100;"
                                        data-codigo="${p.codigo}"
                                        data-plato="${p.cantidad}x ${p.plato}"
                                        data-estado="${p.estado}"
                                        data-monto="${p.total}"
                                        data-fecha="${p.fecha}"
                                        data-hora="${p.hora}"
                                        data-local="${p.local}"
                                        data-bs-toggle="modal"
                                        data-bs-target="#modalComprobante">
                                    <i class="bi bi-qr-code"></i> Ver comprobante
                                </button>
                            </div>
                        </div>
                    </div>
                `).join("");
            }
            enlazarBotonesComprobante();
        }
    }

    const formConfirmarPedido = document.getElementById("formConfirmarPedido");
    if (formConfirmarPedido) {
        formConfirmarPedido.addEventListener("submit", (e) => {
            e.preventDefault();
            const plato = document.getElementById("pedidoNombrePlato")?.textContent || "Plato";
            const local = document.getElementById("pedidoNombreLocal")?.textContent || "Local";
            const imagen = document.getElementById("pedidoImagenPlato")?.src || "";
            const cant = selectCantidad?.value || "1";
            const hora = document.getElementById("selectHorarioRetiro")?.value || "--:--";
            const pago = document.getElementById("selectModoPago")?.value || "--";
            const total = cantidadTotalTexto?.textContent || "$0.00";
            const codigo = `RET-${Math.floor(1000 + Math.random() * 9000)}`;

            pedidos.unshift({
                codigo,
                plato,
                local,
                imagen,
                cantidad: cant,
                hora,
                fecha: "Hoy",
                pago,
                total,
                estado: "Confirmado"
            });

            guardarPedidos(pedidos);
            renderizarPedidos();

            const modalEl = document.getElementById("modalConfirmarPedido");
            const modalInstancia = bootstrap.Modal.getInstance(modalEl);
            modalInstancia?.hide();

            alert(`¡Pedido confirmado! Código de retiro: ${codigo}`);
        });
    }

    renderizarPedidos();
    enlazarBotonesComprobante();

    // Navegación inferior (PRINCIPAL / MAPA / FAVORITOS / PEDIDOS)
    const botonesNav = [
        { btn: document.getElementById("navPrincipal"), sec: document.getElementById("seccionPrincipal") },
        { btn: document.getElementById("navMapa"), sec: document.getElementById("seccionMapa") },
        { btn: document.getElementById("navFavoritos"), sec: document.getElementById("seccionFavoritos") },
        { btn: document.getElementById("navPedidos"), sec: document.getElementById("seccionPedidos") }
    ];

    botonesNav.forEach(({ btn, sec }) => {
        if (!btn || !sec) return;
        btn.addEventListener("click", () => {
            botonesNav.forEach(({ btn: b, sec: s }) => {
                s?.classList.add("d-none");
                b?.classList.remove("text-white");
                b?.style.removeProperty("background-color");
                b?.classList.add("btn-light", "text-dark");
            });

            sec.classList.remove("d-none");
            btn.classList.remove("btn-light", "text-dark");
            btn.classList.add("text-white");
            btn.style.backgroundColor = "#212529";
        });
    });

    // =========================================================================
    // NAVEGACIÓN DE BOTONES INFERIORES DEL ESTUDIANTE
    // =========================================================================
    document.querySelectorAll(".btn-nav-estudiante").forEach((boton) => {
        boton.addEventListener("click", (e) => {
            e.preventDefault();
            const destino = boton.dataset.destino;
            if (destino) {
                window.location.assign(destino);
            }
        });
    });
});