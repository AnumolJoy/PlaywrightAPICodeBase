import { test, expect } from '@playwright/test';
let tokenvalue: string;

test.beforeAll(async ({ request }) => {
const responseTags = await request.post('https://conduit-api.bondaracademy.com/api/users/login', {
  data: {"user":{"email":"anumol.notes@gmail.com","password":"Test@123"}}
})
const responseTagsJson = await responseTags.json()
console.log(responseTagsJson)
const token = responseTagsJson.user.token
 tokenvalue = `Token ${token}`
});

test('Get all tags', async ({ request }) => {
const responseTags = await request.get('https://conduit-api.bondaracademy.com/api/tags')
const responseTagsJson = await responseTags.json()
console.log(responseTagsJson)
expect(responseTags.status()).toBe(200)
expect(responseTagsJson.tags.length).toBeLessThanOrEqual(10)
expect(responseTagsJson.tags[0]).toContain('Test')
});

test('Get all Articles', async ({ request }) => {
const responseTags = await request.get('https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=0')
const responseTagsJson = await responseTags.json()
console.log(responseTagsJson)
expect(responseTags.status()).toBe(200)
expect(responseTagsJson.articles.length).toBeLessThanOrEqual(10)
expect(responseTagsJson.articlesCount).toEqual(10)
});

// test('Create new article', async ({ request }) => {
// const responseTags = await request.post('https://conduit-api.bondaracademy.com/api/users/login', {
//   data: {"user":{"email":"anumol.notes@gmail.com","password":"Test@123"}}
// })
// const responseTagsJson = await responseTags.json()
// console.log(responseTagsJson)
// const token = responseTagsJson.user.token
// console.log(token)
// const tokenvalue = `Token ${token}`
// const responseCreateArticle = await request.post('https://conduit-api.bondaracademy.com/api/articles', {
//   data: {"article":{"title":"Test Article","description":"Test Description","body":"Test Body","tagList":["Test"]}},
//   headers: {
//     'Authorization': tokenvalue
//   }
// })
// const responseCreateArticleJson = await responseCreateArticle.json()
// console.log(responseCreateArticleJson)
// expect(responseCreateArticle.status()).toBe(201)

// const articlesResponse = await request.get('https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=0',
// {
//   headers: {
//     'Authorization': tokenvalue
//   }
// })

// const articleResponseJson = await articlesResponse.json()
// console.log(articleResponseJson)
// expect(articleResponseJson.articles[0].title).toEqual('Test Article')
// expect(articlesResponse.status()).toEqual(200)
// });



test('Create new article and Delete the created article', async ({ request }) => {

const responseCreateArticle = await request.post('https://conduit-api.bondaracademy.com/api/articles', {
  data: {"article":{"title":"Test Article New","description":"Test Description","body":"Test Body","tagList":["Test"]}},
  headers: {
    'Authorization': tokenvalue
  }
})
const responseCreateArticleJson = await responseCreateArticle.json()
console.log(responseCreateArticleJson)
//expect(responseCreateArticle.status()).toBe(201)
const articleSlug = await responseCreateArticleJson.article.slug
console.log(articleSlug)

const articlesResponse = await request.get('https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=0',
{
  headers: {
    'Authorization': tokenvalue
  }
})

const articleResponseJson = await articlesResponse.json()
console.log(articleResponseJson)
expect(articleResponseJson.articles[0].title).toContain('Test Article')
expect(articlesResponse.status()).toEqual(200)

const deleteArticleResponse = await request.delete(`https://conduit-api.bondaracademy.com/api/articles/${articleSlug}`,
{
  headers: {
    'Authorization': tokenvalue
  }
})
expect(deleteArticleResponse.status()).toEqual(204)
});


test('Create new article, Update the article and Delete the created article', async ({ request }) => {

const responseCreateArticle = await request.post('https://conduit-api.bondaracademy.com/api/articles', {
  data: {"article":{"title":"Test Article Created","description":"Test Description","body":"Test Body","tagList":["Test"]}},
  headers: {
    'Authorization': tokenvalue
  }
})
const responseCreateArticleJson = await responseCreateArticle.json()
console.log(responseCreateArticleJson)
expect(responseCreateArticle.status()).toBe(201)
const articleSlug = responseCreateArticleJson.article.slug
console.log(articleSlug)

const articlesResponse = await request.get('https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=0',
{
  headers: {
    'Authorization': tokenvalue
  }
})

const articleResponseJson = await articlesResponse.json()
console.log(articleResponseJson)
expect(articleResponseJson.articles[0].title).toContain('Test Article')
expect(articlesResponse.status()).toEqual(200)

const updateArticleResponse = await request.put(`https://conduit-api.bondaracademy.com/api/articles/${articleSlug}`,
{
  data: {"article":{"title":"Test Article Updated","description":"Test Description Updated","body":"Test Body Updated","tagList":["Test"]}},
  headers: {
    'Authorization': tokenvalue
  }
})
const updateArticleResponseJson = await updateArticleResponse.json()
console.log(updateArticleResponseJson)
expect(updateArticleResponse.status()).toEqual(200)
expect(updateArticleResponseJson.article.title).toEqual('Test Article Updated')
const updatedArticleSlug = updateArticleResponseJson.article.slug

const deleteArticleResponse = await request.delete(`https://conduit-api.bondaracademy.com/api/articles/${updatedArticleSlug}`,
{
  headers: {
    'Authorization': tokenvalue
  }
})
expect(deleteArticleResponse.status()).toEqual(204)
});