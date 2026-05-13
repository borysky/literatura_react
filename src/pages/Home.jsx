import { IME_APLIKACIJE } from '../constants'

export default function Home() {
    return (
        <div style={{ textAlign: 'center', maxWidth: '800px', margin: '40px auto' }}>
            <h2 style={{ marginBottom: '24px' }}>{IME_APLIKACIJE}</h2>
            <img
                src="/literatura.png"
                alt="Literatura"
                className="hero-slika"
                style={{ width: '100%', borderRadius: '6px' }}
            />
        </div>
    )
}
