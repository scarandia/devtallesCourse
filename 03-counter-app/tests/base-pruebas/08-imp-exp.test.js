import { getHeroeById, getHeroesByOwner } from "../../src/base-pruebas/08-imp-exp";

describe('Pruebas 08-imp-exp', () => {

    test('getHeroeById debe retornar un heroe por ID', () => {

        const id = 1;
        const hero = getHeroeById(id);

        expect(hero).toEqual({ id: 1, name: 'Batman', owner: 'DC' })

    })

    test('getHeroeById debe retornar undefined si no existe el id', () => {

        const id = 100;
        const hero = getHeroeById(id);

        // Falsy = Null, Undefined and False
        expect(hero).toBeFalsy();


    })

    test('getHeroeByOwner debe retornar un arreglo con los heroes de DC', () => {

        const owner = 'DC';
        const heroes = getHeroesByOwner(owner);

        expect(heroes.length).toBe(3);
        expect(heroes).toEqual([
            { id: 1, name: 'Batman', owner: 'DC' },
            { id: 3, name: 'Superman', owner: 'DC' },
            { id: 4, name: 'Flash', owner: 'DC' }
        ]);


    })

    test('getHeroeByOwner debe retornar un arreglo con los heroes de Marvel', () => {

        const owner2 = 'Marvel';
        const heroes2 = getHeroesByOwner(owner2);
        expect(heroes2.length).toBe(2);
        expect(heroes2).toEqual(
            [
                { id: 2, name: 'Spiderman', owner: 'Marvel' },
                { id: 5, name: 'Wolverine', owner: 'Marvel' }
            ]
        )


    })

})