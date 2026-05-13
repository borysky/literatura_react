import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import LiteraturaService from '../../services/literatura/LiteraturaService'
import { Button, Col, Form, Row } from 'react-bootstrap'
import { RouteNames, KOLEGIJI, VRSTE_LITERATURE } from '../../constants'

export default function LiteraturaPromjena() {

    const navigate = useNavigate()
    const params = useParams()
    const [zapis, setZapis] = useState({})
    const [obavezna, setObavezna] = useState(false)

    useEffect(() => {
        ucitajZapis()
    }, [])

    async function ucitajZapis() {
        await LiteraturaService.getBySifra(params.sifra).then((odgovor) => {
            setZapis(odgovor.data)
            setObavezna(odgovor.data.obavezna)
        })
    }

    async function promjeni(noviZapis) {
        await LiteraturaService.promjeni(params.sifra, noviZapis).then(() => {
            navigate(RouteNames.LITERATURA)
        })
    }

    function odradiSubmit(e) {
        e.preventDefault()
        const podaci = new FormData(e.target)
        promjeni({
            naslov: podaci.get('naslov'),
            autor: podaci.get('autor'),
            vrstaLiterature: podaci.get('vrstaLiterature'),
            kolegij: podaci.get('kolegij'),
            godina: parseInt(podaci.get('godina')),
            obavezna: obavezna
        })
    }

    return (
        <>
            <h3>Promjena podataka literature</h3>
            <Form onSubmit={odradiSubmit}>
                <Form.Group controlId="naslov" className="mb-3">
                    <Form.Label>Naslov</Form.Label>
                    <Form.Control type="text" name="naslov" required
                        defaultValue={zapis.naslov} />
                </Form.Group>

                <Form.Group controlId="autor" className="mb-3">
                    <Form.Label>Autor</Form.Label>
                    <Form.Control type="text" name="autor" required
                        defaultValue={zapis.autor} />
                </Form.Group>

                <Form.Group controlId="vrstaLiterature" className="mb-3">
                    <Form.Label>Vrsta literature</Form.Label>
                    <Form.Select name="vrstaLiterature" required
                        value={zapis.vrstaLiterature || ''}
                        onChange={(e) => setZapis({ ...zapis, vrstaLiterature: e.target.value })}>
                        <option value="">-- Odaberi vrstu --</option>
                        {VRSTE_LITERATURE.map((v) => (
                            <option key={v} value={v}>{v}</option>
                        ))}
                    </Form.Select>
                </Form.Group>

                <Form.Group controlId="kolegij" className="mb-3">
                    <Form.Label>Kolegij</Form.Label>
                    <Form.Select name="kolegij" required
                        value={zapis.kolegij || ''}
                        onChange={(e) => setZapis({ ...zapis, kolegij: e.target.value })}>
                        <option value="">-- Odaberi kolegij --</option>
                        {KOLEGIJI.map((k) => (
                            <option key={k} value={k}>{k}</option>
                        ))}
                    </Form.Select>
                </Form.Group>

                <Form.Group controlId="godina" className="mb-3">
                    <Form.Label>Godina izdanja</Form.Label>
                    <Form.Control type="number" name="godina" min="1900" max="2099" required
                        defaultValue={zapis.godina} />
                </Form.Group>

                <Form.Group controlId="obavezna" className="mb-3">
                    <Form.Check label="Obavezna literatura" name="obavezna"
                        checked={obavezna}
                        onChange={(e) => { setObavezna(e.target.checked) }} />
                </Form.Group>

                <Row className="mt-4">
                    <Col>
                        <Link to={RouteNames.LITERATURA} className="btn btn-danger">
                            Odustani
                        </Link>
                    </Col>
                    <Col>
                        <Button type="submit" variant="success">
                            Spremi promjene
                        </Button>
                    </Col>
                </Row>
            </Form>
        </>
    )
}
