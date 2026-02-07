var choice = prompt("welcome to perimeter calculator. \n please enter you choice. \n1.perimeter of rectangle. \n2.perimeter of triangle. \n3.perimeter of circle. \n4.perimeter of square");

if (choice == '1') {
    var l = prompt('enter the length')
    var b = prompt('enter the breadth')
    var result = Number(l) * Number(b) * 2
    alert('the perimeter is ' + result)
}
if (choice == '2') {
    var a = prompt('enter the value')
    var b = prompt('enter the value')
    var c = prompt('enter the value')
    var result = number(a) + number(b) + number(c)
    alert('the perimeter is ' + result)
}

if (choice == '3') {
    var r = prompt('enter the radius')
    var result = 2 * 3.14 * Number(r) 
    alert('the perimeter is ' + result)
}

if (choice == '4') {
    var s = prompt('enter the side')
    var result = Number(s) * 4
    alert('the perimeter is ' + result)
}