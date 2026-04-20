import http from 'k6/http';

export function Login(username,password) {
    const endPoint = 'https://fakestoreapi.com/auth/login';

    //console.log(`Intentando login con: ${username} / ${password}`);

    const camposDatos = JSON.stringify({
        username: username,
        password: password,
    });
    const parametros = {
        headers: {'Content-Type': 'application/json',},
    };
    return http.post(endPoint,camposDatos,parametros);
}