var feet = document.getElementById("feet");
var inch = document.getElementById("inch");

feet.addEventListener("input", function () {
    let f = this.value;
    let i = f * 12;
    inch.value = i;
});

inch.addEventListener("input", function () {
    let i = this.value;
    let f = i / 12;

    if (!Number.isInteger(f)) {
        f = f.toFixed(2);
    };
    feet.value = f;
});

var meter = document.getElementById("meter");
var cm = document.getElementById("cm");

meter.addEventListener("input", function () {
    let f = this.value;
    let i = f * 100;
    cm.value = i;
});

cm.addEventListener("input", function () {
    let i = this.value;
    let f = i / 100;

    if (!Number.isInteger(f)) {
        f = f.toFixed(2);
    };
    meter.value = f;
});

var kg = document.getElementById("kg");
var gm = document.getElementById("gm");

kg.addEventListener("input", function () {
    let f = this.value;
    let i = f * 1000;
    gm.value = i;
});

gm.addEventListener("input", function () {
    let i = this.value;
    let f = i / 1000;

    if (!Number.isInteger(f)) {
        f = f.toFixed(2);
    };
    kg.value = f;
});

var feet = document.getElementById("fe");
var meter = document.getElementById("me");

feet.addEventListener("input", function () {
    let f = this.value;
    let i = f * 3.28084;
    me.value = i;
});

meter.addEventListener("input", function () {
    let i = this.value;
    let f = i / 3.28084;

    if (!Number.isInteger(f)) {
        f = f.toFixed(2);
    };
    fe.value = f;
});