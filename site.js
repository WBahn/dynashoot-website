fetch('header.html')
    .then(response => response.text())
    .then(header => {
        document.getElementById('site-header').innerHTML = header;
    });