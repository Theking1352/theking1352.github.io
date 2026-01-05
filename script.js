window.onload = async () => {
    const select = document.getElementById('country');
    try {
        const res = await fetch('https://restcountries.com/v3.1/all?fields=name');
        const data = await res.json();
        const countries = data.map(c => c.name.common).sort();
        select.innerHTML = '<option value="" disabled selected>País</option>';
        countries.forEach(c => {
            let opt = document.createElement('option');
            opt.value = c; opt.innerText = c;
            select.appendChild(opt);
        });
    } catch (e) { select.innerHTML = '<option value="Global">Global</option>'; }
};

document.getElementById('cardNumber').addEventListener('input', (e) => {
    let val = e.target.value.replace(/\D/g, '');
    const visa = document.getElementById('visaLogo'), master = document.getElementById('masterLogo'), amex = document.getElementById('amexLogo');
    const cvv = document.getElementById('cvv');
    [visa, master, amex].forEach(img => img.className = 'card-logo');
    if (val.startsWith('4')) { visa.classList.add('visa-active'); cvv.maxLength = 3; }
    else if (val.startsWith('5')) { master.classList.add('master-active'); cvv.maxLength = 3; }
    else if (val.startsWith('3')) { amex.classList.add('amex-active'); cvv.maxLength = 4; }
    e.target.value = val.replace(/(\d{4})(?=\d)/g, '$1 ');
});

document.getElementById('exp').addEventListener('input', (e) => {
    let val = e.target.value.replace(/\D/g, '');
    if (val.length >= 2) { e.target.value = val.slice(0, 2) + '/' + val.slice(2, 4); }
    else { e.target.value = val; }
});

function showAlert(msg) {
    const err = document.getElementById('errorMessage');
    err.innerText = msg; err.style.display = 'block';
    document.getElementById('mainCard').classList.add('shake');
    setTimeout(() => { document.getElementById('mainCard').classList.remove('shake'); err.style.display = 'none'; }, 3000);
}