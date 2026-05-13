import { literatura } from './LiteraturaPodaci'

// 1/4 Read od CRUD
async function get() {
    return { data: [...literatura] }
}

async function getBySifra(sifra) {
    return { data: literatura.find(l => l.sifra === parseInt(sifra)) }
}

// 2/4 Create od CRUD
async function dodaj(zapis) {
    if (literatura.length === 0) {
        zapis.sifra = 1
    } else {
        zapis.sifra = literatura[literatura.length - 1].sifra + 1
    }
    literatura.push(zapis)
}

// 3/4 Update od CRUD
async function promjeni(sifra, zapis) {
    const index = nadiIndex(sifra)
    literatura[index] = { ...literatura[index], ...zapis }
}

function nadiIndex(sifra) {
    return literatura.findIndex(l => l.sifra === parseInt(sifra))
}

// 4/4 Delete od CRUD
async function obrisi(sifra) {
    const index = nadiIndex(sifra)
    literatura.splice(index, 1)
}

export default {
    get,
    getBySifra,
    dodaj,
    promjeni,
    obrisi
}
