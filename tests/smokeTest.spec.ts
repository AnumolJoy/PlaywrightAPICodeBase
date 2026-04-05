import { test } from '../utils/fixtures';

test('Smoke Test', async ({ api }) => {
    api
        .url('https://conduit-api.bondaracademy.com/api')
        .path('/articles')
        .params({ limit: 10, offset: 0 })
        .headers({ 'Authorization': 'tokenvalue' })
        .body({ "user": { "email": "anumul.notes@gmail.com", "password": "Test@123" } });
});