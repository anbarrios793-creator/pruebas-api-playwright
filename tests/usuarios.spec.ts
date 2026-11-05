
import { test, expect } from '@playwright/test';

const usuariosEsperados = [

  { id: 1, nombre: 'Leanne Graham' },
  { id: 2, nombre: 'Ervin Howell' },
];

for (const esperado of usuariosEsperados) {
  test(`consultar usuario ${esperado.id}`, async ({ request }) => {
    const response = await request.get(
      `https://jsonplaceholder.typicode.com/users/${esperado.id}`
    );

    expect(response.status()).toBe(200);

    const usuario = await response.json();

    expect(usuario.id).toBe(esperado.id);
    expect(usuario.name).toBe(esperado.nombre);
    expect(usuario.email).toBe(
      esperado.id === 1 ? 'Sincere@april.biz' : 'Shanna@melissa.tv'
    );
  });
}

test('usuario inexistente devuelve 404', async ({ request }) => {
  const response = await request.get(
    'https://jsonplaceholder.typicode.com/users/9999'
  );

  expect(response.status()).toBe(404);
});

// Practica de Git: revisar cambios antes del commit 

// Practica del Dia 3: trabajo organizado con ramas