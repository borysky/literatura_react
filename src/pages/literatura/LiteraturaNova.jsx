import { Button, Col, Form, Row } from 'react-bootstrap'
import { RouteNames, KOLEGIJI, VRSTE_LITERATURE } from '../../constants'
import { Link, useNavigate } from 'react-router-dom'
import LiteraturaService from '../../services/literatura/LiteraturaService'

export default function LiteraturaNova() {

    const navigate = useNavigate()

    async function dodaj(zapis) {
        await LiteraturaService.dodaj(zapis).then(() => {
            navigate(RouteNames.LITERATURA)
        })
    }

    function odradiSubmit(e) {
        e.preventDefault()
        const podaci = new FormData(e.target)
        dodaj({
            naslov: podaci.get('naslov'),
            autor: podaci.get('autor'),
            vrstaLiterature: podaci.get('vrstaLiterature'),
            kolegij: podaci.get('kolegij'),
            godina: parseInt(podaci.get('godina')),
            obavezna: podaci.get('obavezna') === 'on'
        })
    }

    return (
        <>
            <h3>Unos nove literature</h3>
            <Form onSubmit={odradiSubmit}>
                <Form.Group controlId="naslov" className="mb-3">
                    <Form.Label>Naslov</Form.Label>
                    <Form.Control type="text" name="naslov" required />
                </Form.Group>

                <Form.Group controlId="autor" className="mb-3">
                    <Form.Label>Autor</Form.Label>
                    <Form.Control type="text" name="autor" required />
                </Form.Group>

                <Form.Group controlId="vrstaLiterature" className="mb-3">
                    <Form.Label>Vrsta literature</Form.Label>
                    <Form.Select name="vrstaLiterature" required>
                        <option value="">-- Odaberi vrstu --</option>
                        {VRSTE_LITERATURE.map((v) => (
                            <option key={v} value={v}>{v}</option>
                        ))}
                    </Form.Select>
                </Form.Group>

                <Form.Group controlId="kolegij" className="mb-3">
                    <Form.Label>Kolegij</Form.Label>
                    <Form.Select name="kolegij" required>
                        <option value="">-- Odaberi kolegij --</option>
                        {KOLEGIJI.map((k) => (
                            <option key={k} value={k}>{k}</option>
                        ))}
                    </Form.Select>
                </Form.Group>

                <Form.Group controlId="godina" className="mb-3">
                    <Form.Label>Godina izdanja</Form.Label>
                    <Form.Control type="number" name="godina" min="1900" max="2099" required />
                </Form.Group>

                <Form.Group controlId="obavezna" className="mb-3">
                    <Form.Check label="Obavezna literatura" name="obavezna" />
                </Form.Group>

                <Row className="mt-4">
                    <Col>
                        <Link to={RouteNames.LITERATURA} className="btn btn-danger">
                            Odustani
                        </Link>
                    </Col>
                    <Col>
                        <Button type="submit" variant="success">
                            Dodaj literaturu
                        </Button>
                    </Col>
                </Row>
            </Form>
        </>
    )
}
