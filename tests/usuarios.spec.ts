
import { test, expect } from '@playwright/test';

const usuariosEsperados = [
  {
    id: 1,
    nombre: 'Leanne Graham',
    correo: 'Sincere@april.biz'
  },
  {
    id: 2,
    nombre: 'Ervin Howell',
    correo: 'Shanna@melissa.tv'
  },
  {
    id: 3,
    nombre: 'Clementine Bauch',
    correo: 'Nathan@yesenia.net'
  },
  { 
    id: 4,
    nombre: 'Patricia Lebsack',
    correo: 'Julianne.OConner@kory.org'
  },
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
    expect(usuario.email).toBe(esperado.correo);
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