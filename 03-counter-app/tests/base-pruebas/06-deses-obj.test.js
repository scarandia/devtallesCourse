import { usContext } from "../../src/base-pruebas/06-deses-obj";

describe('Pruebas en 05-funciones', () => {

    test('usContext should return an object', () => {

        const clave = 123;
        const nombre = 'Sebastian';
        const edad = 23;

        const user = {
            nombreClave: clave,
            anios: edad,
            latlng: {
                lat: 14.1232,
                lng: -12.3232
            }
        }

        const context = usContext({ clave, nombre, edad });

        expect(user).toEqual(context);

    })
});