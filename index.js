import express from 'express';
import axios from 'axios';

const app = express();
const port = 3000;
app.use(express.static('public'));
var api_url ='https://api.coinpaprika.com/v1';

app.get('/', async(req, res) => {
    try {
        const result = await axios.get(api_url + '/coins');
        const data = result.data[Math.floor(Math.random() * result.data.length)];
        res.render('index.ejs', {content: data});
    }
    catch(error){
        res.render('index.ejs', {error: error.message});
    }
})

app.listen(port, ()=>{
    console.log(`Server is running on http://localhost:${port}`);
})