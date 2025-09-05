export default function Navbar() {
  return (
    <nav style={{ padding: '10px', background: '#333', color: 'white' }}>
      <a href="/" style={{ margin: '0 10px', color: 'white' }}>Home</a>
      <a href="/services" style={{ margin: '0 10px', color: 'white' }}>Services</a>
      <a href="/contact" style={{ margin: '0 10px', color: 'white' }}>Contact</a>
    </nav>
  );
}