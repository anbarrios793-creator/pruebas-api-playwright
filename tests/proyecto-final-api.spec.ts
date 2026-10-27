import { test, expect, request} from '@playwright/test';

test('consultar una publicación por ID', async ({ request }) => {
    const response = await request.get(
        'https://jsonplaceholder.typicode.com/posts/1'
    );

    expect(response.status()).toBe(200);

    const publicación = await response.json();

    expect(publicación.id).toBe(1);
    expect(publicación.userId).toBe(1);
    expect(publicación.title).toBeTruthy();
});

test('publicación inexistente devuelve 404', async ({ request }) => {
    const response = await request.get(
        'https://jsonplaceholder.typicode.com/posts/9999'
    );

    expect(response.status()).toBe(404);

});

test('crear una publicación con POST', async ({ request }) => {
    const response = await request.post(
        'https://jsonplaceholder.typicode.com/posts',
        {
            data: {
                title: 'Prueba QA',
                body: 'Mi primera prueba POST con Playwright',
                userId:1,
            },
        }

    );

    expect(response.status()).toBe(201);

    const publicacion = await response.json();

    expect(publicacion.title).toBe('Prueba QA');
    expect(publicacion.body).toBe(
        'Mi primera prueba POST con Playwright'
    );

    expect(publicacion.userId).toBe(1);
    expect(publicacion.id).toBeTruthy();
});


test('actualizar una publicación con PUT', async ({ request }) => {
  const response = await request.put(
    'https://jsonplaceholder.typicode.com/posts/1',
    {
      data: {
        id: 1,
        title: 'Publicación actualizada por QA',
        body: 'Probando el método PUT',
        userId: 1,
      },
    }
  );

  expect(response.status()).toBe(200);

  const publicacion = await response.json();

  expect(publicacion.id).toBe(1);
  expect(publicacion.title).toBe('Publicación actualizada por QA');
  expect(publicacion.body).toBe('Probando el método PUT');
  expect(publicacion.userId).toBe(1);
});

test ('actualizar solo el título con PATCH', async ({ request }) => {
    const response = await request.patch(
        'https://jsonplaceholder.typicode.com/posts/1',
        {
            data: {
                title: 'Título actualizado con PATCH',
            },
        }

    );

    expect(response.status()).toBe(200);

    const publicacion = await response.json();

    expect(publicacion.id).toBe(1);
    expect(publicacion.title).toBe('Título actualizado con PATCH')
});

test('eliminar una publicación con DELETE', async ({ request}) => {
    const response = await request.delete(
        'https://jsonplaceholder.typicode.com/posts/1'
    );

    expect(response.status()).toBe(200);
});