import { app } from './app.ts';
const port = 4000;
app.listen(port, () => {
    console.log(`server running on http://localhost:${port}`)
});