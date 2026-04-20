import http from 'k6/http'
import { SharedArray } from 'k6/data';
import { Login } from "../modulos/login-API.js";
import papaparse from '../Librerias/papaparse.js';
import { check, sleep } from 'k6';
import { scenario } from 'k6/execution';
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";


//Carga del CVS 
const datos = new SharedArray ('usuarios', function () {
    return papaparse.parse(open('../datos/usuarios.csv'), { header: true }).data;   
});

export const options = {
    scenarios: {
        constant_request_rate: {
            executor: 'constant-arrival-rate',
            rate: 20,
            timeunit: '1s',
            duration: '30s',
            preallocatedVUs: 30,
            maxVUs: 50,
        },
    },

    threshods: {
        http_req_failed: ['rate<0.03'],
        http_req_duration: ['p(95)<1500'],
    },

};

export default function () {
    //const usuario = datos[(__VU - 1) % datos.length];
    const usuario = datos[scenario.iterationInTest % datos.length];
    const respuesta = Login(usuario.username, usuario.password);

    check(respuesta, {
        'Login exitoso (201)': (r) => r.status === 201,
    });

    console.log(`ejecutado con: ${usuario.username}`);

    sleep(1);
}

export function handleSummary(data) {
    return {
        "Reportes/reporte_login.html": htmlReport(data),
    };
}