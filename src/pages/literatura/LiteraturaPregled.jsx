import { useEffect, useState } from 'react'
import LiteraturaService from '../../services/literatura/LiteraturaService'
import { Button, Table } from 'react-bootstrap'
import { FaBookOpen, FaBook } from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom'
import { RouteNames } from '../../constants'

export default function LiteraturaPregled() {

    const navigate = useNavigate()
    const [literatura, setLiteratura] = useState([])

    useEffect(() => {
        ucitajLiteraturu()
    }, [])

    async function ucitajLiteraturu() {
        await LiteraturaService.get().then((odgovor) => {
            setLiteratura(odgovor.data)
        })
    }

    async function obrisi(sifra) {
        if (!confirm('Sigurno obrisati zapis?')) {
            return
        }
        await LiteraturaService.obrisi(sifra)
        ucitajLiteraturu()
    }

    return (
        <>
            <Link to={RouteNames.LITERATURA_NOVA}
                className="btn btn-success w-100 my-3">
                Dodaj novu literaturu
            </Link>
            <Table striped bordered hover>
                <thead>
                    <tr>
                        <th>Naslov</th>
                        <th>Autor</th>
                        <th>Vrsta</th>
                        <th>Kolegij</th>
                        <th>Godina</th>
                        <th>Obavezna</th>
                        <th>Akcija</th>
                    </tr>
                </thead>
                <tbody>
                    {literatura && literatura.map((zapis) => (
                        <tr key={zapis.sifra}>
                            <td>{zapis.naslov}</td>
                            <td>{zapis.autor}</td>
                            <td>{zapis.vrstaLiterature}</td>
                            <td>{zapis.kolegij}</td>
                            <td>{zapis.godina}</td>
                            <td style={{ textAlign: 'center' }}>
                                {zapis.obavezna
                                    ? <FaBookOpen size={22} color="green" />
                                    : <FaBook size={22} color="gray" />
                                }
                            </td>
                            <td>
                                <Button onClick={() => { navigate(`/literatura/${zapis.sifra}`) }}>
                                    Promjeni
                                </Button>
                                &nbsp;&nbsp;
                                <Button variant="danger" onClick={() => { obrisi(zapis.sifra) }}>
                                    Obriši
                                </Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </>
    )
}
