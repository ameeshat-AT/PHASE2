import { app } from './mainapp.ts';

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Task Express API deployed on http://localhost:${PORT}`);
});
