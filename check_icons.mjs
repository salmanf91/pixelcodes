import('lucide-react').then(m => {
    const keys = Object.keys(m);
    console.log('Menu exists:', keys.includes('Menu'));
    console.log('X exists:', keys.includes('X'));
    console.log('ChevronRight exists:', keys.includes('ChevronRight'));
    console.log('ChevronDown exists:', keys.includes('ChevronDown'));
    console.log('XIcon exists:', keys.includes('XIcon'));
});
