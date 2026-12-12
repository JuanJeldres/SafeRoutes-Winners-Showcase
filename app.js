// =========================================================================
// CONFIGURACIÓN PÚBLICA / MODO DEMO LOCAL
// Cambia DEMO_MODE a `false` y completa tus identificadores AWS si deseas
// conectar este frontend a un backend real.
// =========================================================================
const DEMO_MODE = true;

const AWS_CONFIG = {
  UserPoolId: "us-west-2_XXXXXXXXX",
  ClientId: "XXXXXXXXXXXXXXXXXXXXXXXXXX",
  ApiBaseUrl: "https://tu-api-id.execute-api.us-west-2.amazonaws.com",
};

const poolData = {
  UserPoolId: AWS_CONFIG.UserPoolId,
  ClientId: AWS_CONFIG.ClientId,
};

const userPool =
  !DEMO_MODE && typeof AmazonCognitoIdentity !== "undefined"
    ? new AmazonCognitoIdentity.CognitoUserPool(poolData)
    : null;

const API_URL = `${AWS_CONFIG.ApiBaseUrl}/reports`;
const HITOS_API_URL = `${AWS_CONFIG.ApiBaseUrl}/hitos`;
const ASIGNAR_API_URL = `${AWS_CONFIG.ApiBaseUrl}/asignar`;

// Lista de rescatistas para desplegable
const RESCATISTAS = [
  "Unidad Alfa - Guardaparques Norte",
  "Unidad Bravo - Rescate Alta Montaña",
  "Unidad Charlie - Paramédico Sendero",
  "Brigada 1 - Respuesta Rápida",
  "Brigada 2 - Soporte Terreno",
];

// Hitos de ejemplo (basados en el catálogo de referencia de zonas de trekking)
const DEMO_HITOS_CATALOGO = [
  {
    HitoID: "KM-01",
    Nombre: "Portería y Control de Acceso",
    TrailID: "TDP-BASE-TORRES",
    Elevacion: 290,
    RiesgoBase: 2,
    Latitud: -50.985,
    Longitud: -73.012,
  },
  {
    HitoID: "KM-05",
    Nombre: "Refugio y Sector Intermedio",
    TrailID: "TDP-BASE-TORRES",
    Elevacion: 540,
    RiesgoBase: 4,
    Latitud: -50.962,
    Longitud: -73.031,
  },
  {
    HitoID: "KM-09",
    Nombre: "Mirador y Morrena Superior",
    TrailID: "TDP-BASE-TORRES",
    Elevacion: 870,
    RiesgoBase: 7,
    Latitud: -50.941,
    Longitud: -73.048,
  },
  {
    HitoID: "P-03",
    Nombre: "Paso de Altura y Ventisquero",
    TrailID: "TDP-CIRCUITO-O-PASO",
    Elevacion: 1210,
    RiesgoBase: 8,
    Latitud: -50.925,
    Longitud: -73.072,
  },
];

// Incidentes simulados en memoria para el modo demo
const ahoraSeg = Math.floor(Date.now() / 1000);
window.demoIncidentesState = [
  {
    RemitenteID: "+56 9 5555 0101",
    NombreExcursionista: "Camila Rojas",
    Timestamp: String(ahoraSeg - 900),
    Estado: "EMERGENCIA",
    Hito: "KM-09",
    HitoNombre: "Mirador y Morrena Superior",
    MensajeOriginal: "SOS esguince de tobillo con ráfagas fuertes en el sector",
    RiskScore: "CRITICO - ALERTA ROJA",
    TipoEvento: "ALERTA_EMERGENCIA",
    Elevacion: 870,
    lat: -50.941,
    lng: -73.048,
    Rescatista: "",
  },
  {
    RemitenteID: "+56 9 5555 0102",
    NombreExcursionista: "Diego Morales",
    Timestamp: String(ahoraSeg - 2400),
    Estado: "ALERTA_RETRASO",
    Hito: "KM-05",
    HitoNombre: "Refugio y Sector Intermedio",
    MensajeOriginal: "Ventana de check-out superada sin reporte de salida",
    RiskScore: "MODERADO - PRECAUCIÓN",
    TipoEvento: "RETRASO_CHECKOUT",
    Elevacion: 540,
    lat: -50.962,
    lng: -73.031,
    Rescatista: "Unidad Alfa - Guardaparques Norte",
  },
  {
    RemitenteID: "+56 9 5555 0103",
    NombreExcursionista: "Valentina Soto",
    Timestamp: String(ahoraSeg - 4200),
    Estado: "NOTIFICACION",
    Hito: "P-03",
    HitoNombre: "Paso de Altura y Ventisquero",
    MensajeOriginal: "Aviso: sendero con neblina intermitente, avanzamos con calma",
    RiskScore: "BAJO - INFORMATIVO",
    TipoEvento: "NOTIFICACION_RUTA",
    Elevacion: 1210,
    lat: -50.925,
    lng: -73.072,
    Rescatista: "",
  },
];

// Caché global con los hitos oficiales
window.catalogoHitosCache = [];

function mostrarDashboardDemo(correoUsuario) {
  const correoLabel = document.getElementById("operador-correo-label");
  if (correoLabel && correoUsuario) {
    correoLabel.textContent = correoUsuario;
  }
  sessionStorage.setItem("jwtToken", DEMO_MODE ? "demo-token" : "");
  document.getElementById("login-screen").style.display = "none";
  document.getElementById("dashboard").style.display = "flex";
  cargarCatalogoHitos(sessionStorage.getItem("jwtToken"));
  cargarAlertas(sessionStorage.getItem("jwtToken"));
}

window.onload = function () {
  if (DEMO_MODE) {
    const emailInput = document.getElementById("email");
    const passInput = document.getElementById("password");
    if (emailInput && !emailInput.value) {
      emailInput.value = "demo.operador@saferoutes.cl";
    }
    if (passInput && !passInput.value) {
      passInput.value = "DemoSeguro2026";
    }
  }

  const token = sessionStorage.getItem("jwtToken");
  if (token) {
    document.getElementById("login-screen").style.display = "none";
    document.getElementById("dashboard").style.display = "flex";
    cargarAlertas(token);
    cargarCatalogoHitos(token);
  }
};

// 2. Función para iniciar sesión (Demo Local o AWS Cognito)
function iniciarSesion() {
  const email = document.getElementById("email").value.trim();
  const pass = document.getElementById("password").value;

  if (DEMO_MODE) {
    mostrarDashboardDemo(email || "demo.operador@saferoutes.cl");
    return;
  }

  if (!email || !pass) {
    alert("Por favor ingresa tu correo y contraseña.");
    return;
  }

  const authenticationDetails = new AmazonCognitoIdentity.AuthenticationDetails({
    Username: email,
    Password: pass,
  });

  const cognitoUser = new AmazonCognitoIdentity.CognitoUser({
    Username: email,
    Pool: userPool,
  });

  cognitoUser.authenticateUser(authenticationDetails, {
    onSuccess: function (result) {
      const accessToken = result.getIdToken().getJwtToken();
      sessionStorage.setItem("jwtToken", accessToken);
      mostrarDashboardDemo(email);
    },
    onFailure: function (err) {
      console.error("Error en login:", err);
      alert(
        "Error al iniciar sesión: " +
          (err.message || "Verifica tus credenciales."),
      );
    },
    newPasswordRequired: function (userAttributes) {
      delete userAttributes.email_verified;
      delete userAttributes.phone_number_verified;
      delete userAttributes.email;

      const newPassword = prompt(
        "Es tu primer inicio de sesión. Ingresa una nueva contraseña definitiva:",
      );

      if (newPassword) {
        cognitoUser.completeNewPasswordChallenge(
          newPassword,
          userAttributes,
          this,
        );
      } else {
        alert("Debes ingresar una nueva contraseña para continuar.");
      }
    },
  });
}

// 3. Función para cerrar sesión
function cerrarSesion() {
  if (!DEMO_MODE && userPool) {
    const cognitoUser = userPool.getCurrentUser();
    if (cognitoUser != null) {
      cognitoUser.signOut();
    }
  }

  sessionStorage.removeItem("jwtToken");
  document.getElementById("dashboard").style.display = "none";
  document.getElementById("login-screen").style.display = "flex";
  if (!DEMO_MODE) {
    document.getElementById("password").value = "";
  }
}

// 4. Cargar catálogo de hitos (Demo Local o API Gateway)
async function cargarCatalogoHitos(token) {
  const selectHito = document.getElementById("manual-hito");
  const jwt = token || sessionStorage.getItem("jwtToken") || "";

  if (selectHito) {
    selectHito.disabled = true;
    selectHito.innerHTML =
      '<option value="" disabled selected>⏳ Cargando hitos...</option>';
  }

  if (DEMO_MODE) {
    window.catalogoHitosCache = [...DEMO_HITOS_CATALOGO];
    renderizarSelectHitos(window.catalogoHitosCache);
    if (typeof inicializarModuloClimaZonas === "function") {
      inicializarModuloClimaZonas(window.catalogoHitosCache);
    }
    return;
  }

  try {
    const respuesta = await fetch(HITOS_API_URL, {
      method: "GET",
      headers: {
        Authorization: jwt,
        "Content-Type": "application/json",
      },
    });

    if (!respuesta.ok) throw new Error(`Error HTTP: ${respuesta.status}`);

    const data = await respuesta.json();
    const hitos = Array.isArray(data) ? data : data.hitos || data.items || [];

    window.catalogoHitosCache = hitos;
    renderizarSelectHitos(hitos);

    if (typeof inicializarModuloClimaZonas === "function") {
      inicializarModuloClimaZonas(hitos);
    }
  } catch (error) {
    console.error("Error al cargar catálogo de hitos:", error);
    if (selectHito) {
      selectHito.innerHTML =
        '<option value="" disabled selected>❌ Error al cargar hitos</option>';
      selectHito.disabled = false;
    }
  }
}

function renderizarSelectHitos(hitos) {
  const selectHito = document.getElementById("manual-hito");
  if (!selectHito) return;

  if (!Array.isArray(hitos) || hitos.length === 0) {
    selectHito.innerHTML =
      '<option value="" disabled selected>⚠️ No hay hitos registrados</option>';
    selectHito.disabled = false;
    return;
  }

  const etiquetasSendero = {
    "TDP-BASE-TORRES": "Sendero Base Torres (TDP-BASE-TORRES)",
    "TDP-CIRCUITO-O-PASO": "Circuito O / Paso (TDP-CIRCUITO-O-PASO)",
  };

  const grupos = {};
  hitos.forEach((item) => {
    const codigo = item.HitoID || item.Hito || item.hito;
    if (!codigo) return;

    const nombre = item.Nombre || item.nombre || "";
    const trailId = item.TrailID || item.Sendero || "Hitos del Parque";

    if (!grupos[trailId]) grupos[trailId] = [];
    grupos[trailId].push({ codigo, nombre });
  });

  selectHito.innerHTML =
    '<option value="" disabled selected>-- Selecciona un hito del parque --</option>';

  Object.entries(grupos).forEach(([trailId, lista]) => {
    lista.sort((a, b) =>
      a.codigo.localeCompare(b.codigo, "es", { numeric: true }),
    );

    const optgroup = document.createElement("optgroup");
    optgroup.label = etiquetasSendero[trailId] || trailId;

    lista.forEach((h) => {
      const option = document.createElement("option");
      option.value = h.codigo;
      option.textContent = h.nombre ? `${h.codigo} — ${h.nombre}` : h.codigo;
      optgroup.appendChild(option);
    });

    selectHito.appendChild(optgroup);
  });

  selectHito.disabled = false;
}

async function marcarResuelto(remitenteId, timestamp) {
  const token = sessionStorage.getItem("jwtToken") || "";

  if (DEMO_MODE) {
    window.demoIncidentesState = window.demoIncidentesState.filter(
      (item) =>
        !(
          String(item.RemitenteID) === String(remitenteId) &&
          String(item.Timestamp) === String(timestamp)
        ),
    );
    if (typeof cargarIncidentesMapaConAuth === "function") {
      await cargarIncidentesMapaConAuth(false);
    }
    return;
  }

  const urlResolver = `${API_URL}?remitente=${encodeURIComponent(remitenteId)}&timestamp=${encodeURIComponent(timestamp)}`;

  try {
    const respuesta = await fetch(urlResolver, {
      method: "GET",
      headers: {
        Authorization: token,
        "Content-Type": "application/json",
      },
    });

    const data = await respuesta.json();

    if (respuesta.ok) {
      cargarAlertas(token);
    } else {
      console.error("Detalle del error en backend:", data);
      alert("Error al resolver: " + (data.error || respuesta.status));
    }
  } catch (error) {
    console.error("Error de red:", error);
  }
}

// Registro manual de emergencia (Demo Local o POST a API)
async function registrarEmergenciaManual() {
  const hito = document.getElementById("manual-hito").value.trim();
  const descripcion = document.getElementById("manual-desc").value.trim();
  const riskScore = document.getElementById("manual-risk").value;

  if (!hito || !descripcion) {
    alert("Por favor completa el Hito y la Descripción de la emergencia.");
    return;
  }

  if (!confirm(`¿Registrar una emergencia en el hito ${hito}?`)) return;

  const boton = document.querySelector(
    'button[onclick="registrarEmergenciaManual()"]',
  );
  let textoOriginal = "+ Generar Alerta de Emergencia";
  if (boton) {
    textoOriginal = boton.innerText;
    boton.innerText = "Registrando...";
    boton.disabled = true;
  }

  const timestampActual = Math.floor(Date.now() / 1000).toString();
  const hitoObj = (window.catalogoHitosCache || []).find(
    (h) => (h.HitoID || "").toUpperCase() === hito.toUpperCase(),
  );

  const payload = {
    RemitenteID: "GUARDAPARQUES",
    Timestamp: timestampActual,
    Estado: "EMERGENCIA",
    Hito: hito.toUpperCase(),
    HitoNombre: hitoObj ? hitoObj.Nombre : "",
    MensajeOriginal: descripcion,
    Mensaje: descripcion,
    MensajeNormalizado: descripcion.toUpperCase(),
    RiskScore: riskScore,
    TipoEvento: "ALERTA_EMERGENCIA",
    Elevacion: hitoObj ? hitoObj.Elevacion : undefined,
    lat: hitoObj ? hitoObj.Latitud : -50.95,
    lng: hitoObj ? hitoObj.Longitud : -73.05,
    Rescatista: "",
  };

  if (DEMO_MODE) {
    window.demoIncidentesState.unshift(payload);
    document.getElementById("manual-hito").value = "";
    document.getElementById("manual-desc").value = "";
    alert("✅ Emergencia simulada registrada en el modo demo local.");
    if (typeof cargarIncidentesMapaConAuth === "function") {
      await cargarIncidentesMapaConAuth(false);
      cambiarPestanaPanel("reportes");
    }
    if (boton) {
      boton.innerText = textoOriginal;
      boton.disabled = false;
    }
    return;
  }

  try {
    const token = sessionStorage.getItem("jwtToken") || "";
    const respuesta = await fetch(API_URL, {
      method: "POST",
      headers: {
        Authorization: token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (respuesta.ok) {
      alert("✅ Emergencia registrada exitosamente.");
      document.getElementById("manual-hito").value = "";
      document.getElementById("manual-desc").value = "";
      cargarAlertas(token);
      if (typeof cargarIncidentesMapaConAuth === "function") {
        cargarIncidentesMapaConAuth();
      }
    } else {
      const errData = await respuesta.json();
      alert(
        "❌ Error al registrar: " +
          (errData.message || errData.error || respuesta.status),
      );
    }
  } catch (error) {
    console.error("Error registrando emergencia manual:", error);
    alert("❌ Error de red o CORS.");
  } finally {
    if (boton) {
      boton.innerText = textoOriginal;
      boton.disabled = false;
    }
  }
}

// Asignar rescatista (Demo Local o POST a API)
async function asignarRescatista(remitenteId, timestamp) {
  const claveAlerta = `${remitenteId}_${timestamp}`;
  const select = document.getElementById(`select-rescatista-${claveAlerta}`);
  const rescatista = select ? select.value : "";

  if (!rescatista) {
    alert("Por favor selecciona un rescatista o unidad antes de asignar.");
    return;
  }

  const asignaciones = JSON.parse(
    localStorage.getItem("saferoutes_asignaciones") || "{}",
  );
  asignaciones[claveAlerta] = rescatista;
  localStorage.setItem("saferoutes_asignaciones", JSON.stringify(asignaciones));

  if (DEMO_MODE) {
    window.demoIncidentesState = window.demoIncidentesState.map((item) => {
      if (
        String(item.RemitenteID) === String(remitenteId) &&
        String(item.Timestamp) === String(timestamp)
      ) {
        return { ...item, Rescatista: rescatista };
      }
      return item;
    });
    alert(`✅ Emergencia asignada (demo local) a: ${rescatista}`);
    if (typeof cargarIncidentesMapaConAuth === "function") {
      await cargarIncidentesMapaConAuth(false);
    }
    return;
  }

  const token = sessionStorage.getItem("jwtToken") || "";

  try {
    const respuesta = await fetch(ASIGNAR_API_URL, {
      method: "POST",
      headers: {
        Authorization: token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        RemitenteID: remitenteId,
        Timestamp: timestamp,
        Rescatista: rescatista,
      }),
    });

    if (!respuesta.ok) {
      const errData = await respuesta.json().catch(() => ({}));
      throw new Error(errData.error || `Error HTTP ${respuesta.status}`);
    }

    alert(`✅ Emergencia asignada a: ${rescatista}`);
    cargarAlertas(token);
  } catch (error) {
    console.error("Error al guardar asignación:", error);
    alert(`❌ No se pudo guardar la asignación: ${error.message}`);
  }
}