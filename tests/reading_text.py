"""Read Japanese base text independently of its optional pronunciation."""
def base_text(locator):
    return locator.evaluate("""node=>{
        const source=node.cloneNode(true);
        source.querySelectorAll('rt,rp').forEach(n=>n.remove());
        return source.textContent;
    }""")
