let n = 5;

for (let i = 0; i < n; i++) {
    let line = "";

    for (let j = 0; j < i; j++) {
        line += " ";
    }

    let num = 1;

    for (let j = 0; j < n - i; j++) {
        line += num + " ";
        num = num * (n - i - j - 1) / (j + 1);
    }

    console.log(line.trim());
}