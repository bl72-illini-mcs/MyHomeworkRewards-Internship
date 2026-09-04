let thirdPointOptionsIndex = 0;

function drawRightTriangle() {
    var canvas = document.getElementById("canvas");
    var ctx = canvas.getContext("2d");

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    document.getElementById("error").innerText = "";

    // Get and parse user input
    var pointAInput = document.getElementById("first-user-val").value;
    var pointBInput = document.getElementById("second-user-val").value;

    var pointA = pointAInput.match(/\(([^,]+),\s*([^)]+)\)/);
    var pointB = pointBInput.match(/\(([^,]+),\s*([^)]+)\)/);

    if (!pointA || !pointB) {
        document.getElementById("error").innerText = "Invalid input format. Please use (x, y) format.";
        return;
    }

    var pointAX = parseInt(pointA[1]);
    var pointAY = parseInt(pointA[2]);
    var pointBX = parseInt(pointB[1]);
    var pointBY = parseInt(pointB[2]);

    // Check if any point is invalid
    if (isNaN(pointAX) || isNaN(pointAY) || isNaN(pointBX) || isNaN(pointBY)) {
        document.getElementById("error").innerText = "Invalid coordinates. Please enter valid numbers for each coordinate.";
        return;
    }

    // Determine Point1 and Point2 based on x-coordinate
    let point1X, point1Y, point2X, point2Y, label1, label2;
    if (pointAX < pointBX) {
        point1X = pointAX;
        point1Y = pointAY;
        point2X = pointBX;
        point2Y = pointBY;
        label1 = 'A';
        label2 = 'B';
    } else {
        point1X = pointBX;
        point1Y = pointBY;
        point2X = pointAX;
        point2Y = pointAY;
        label1 = 'B';
        label2 = 'A';
    }

    // Check if the points are identical
    if (point1X === point2X && point1Y === point2Y) {
        document.getElementById("error").innerText = "Do not input identical points.";
        return;
    }

    // Options to form a right triangle with the right angle under the hypotenuse 
    var thirdPointOptions = point2Y > point1Y ? [{x: point2X, y: point1Y}] : [{x: point1X, y: point2Y}];

    // Choose the current third point option
    var point3X = thirdPointOptions[0].x;
    var point3Y = thirdPointOptions[0].y;

    // Calculate canvas center offsets
    var centerX = canvas.width / 2;
    var centerY = canvas.height / 2;

    // Scale factor to fit the triangle within the canvas with padding
    var padding = 40; // Padding to keep the points from touching the canvas edges
    var maxAbsX = Math.max(Math.abs(point1X), Math.abs(point2X), Math.abs(point3X));
    var maxAbsY = Math.max(Math.abs(point1Y), Math.abs(point2Y), Math.abs(point3Y));
    var scaleFactor = Math.min((canvas.width - padding * 2) / (maxAbsX * 2), (canvas.height - padding * 2) / (maxAbsY * 2));

    // Scale points to fit within the canvas
    var scaledPoint1X = point1X * scaleFactor + centerX;
    var scaledPoint1Y = centerY - point1Y * scaleFactor;
    var scaledPoint2X = point2X * scaleFactor + centerX;
    var scaledPoint2Y = centerY - point2Y * scaleFactor;
    var scaledPoint3X = point3X * scaleFactor + centerX;
    var scaledPoint3Y = centerY - point3Y * scaleFactor;

    // Draw the right triangle
    ctx.beginPath();
    ctx.strokeStyle = "black";
    ctx.moveTo(scaledPoint1X, scaledPoint1Y);
    ctx.lineTo(scaledPoint2X, scaledPoint2Y);
    ctx.lineTo(scaledPoint3X, scaledPoint3Y);
    ctx.closePath();
    ctx.stroke();

    // Draw the hypotenuse in blue
    ctx.beginPath();
    ctx.strokeStyle = "blue";
    ctx.moveTo(scaledPoint1X, scaledPoint1Y);
    ctx.lineTo(scaledPoint2X, scaledPoint2Y);
    ctx.stroke();

    // Label each point with specific offsets to prevent overlap
    labelPoint(ctx, scaledPoint1X, scaledPoint1Y, point1X, point1Y, label1, -20, -10);
    labelPoint(ctx, scaledPoint2X, scaledPoint2Y, point2X, point2Y, label2, 10, 20);
    labelPoint(ctx, scaledPoint3X, scaledPoint3Y, point3X, point3Y, '', -20, 20);

    // Draw axes
    drawAxes(ctx, canvas.width, canvas.height);

    // Draw arrowheads
    drawArrowHead(ctx, canvas.width, canvas.height);

    // Show the calculation process
    showCalculationProcess(point1X, point1Y, point2X, point2Y);
}

function labelPoint(ctx, x, y, originalX, originalY, label, xOffset, yOffset) {
    ctx.fillStyle = "black";
    ctx.font = "14px Arial";
    var labelText = `${label} (${originalX}, ${originalY})`;

    // Ensure label stays within canvas bounds
    var textWidth = ctx.measureText(labelText).width;
    var textHeight = 14; // Approximate text height

    // Adjust label position with given offsets
    x += xOffset;
    y += yOffset;

    if (x + textWidth > ctx.canvas.width) {
        x -= textWidth + 10;
    }
    if (y - textHeight < 0) {
        y += textHeight + 10;
    }

    ctx.fillText(labelText, x, y);
}

function drawAxes(ctx, width, height) {
    ctx.strokeStyle = "black";
    ctx.beginPath();
    ctx.moveTo(width / 2, 0); // X-axis top
    ctx.lineTo(width / 2, height); // X-axis bottom
    ctx.moveTo(0, height / 2); // Y-axis left
    ctx.lineTo(width, height / 2); // Y-axis right
    ctx.stroke();
}

function drawArrowHead(ctx, width, height) {
    ctx.beginPath();

    // Right arrowhead
    ctx.moveTo(width - 10, height / 2 - 5);
    ctx.lineTo(width, height / 2);
    ctx.lineTo(width - 10, height / 2 + 5);

    // Top arrowhead
    ctx.moveTo(width / 2 - 5, 10);
    ctx.lineTo(width / 2, 0);
    ctx.lineTo(width / 2 + 5, 10);

    ctx.stroke();
}

function calculateLength(x1, y1, x2, y2) {
    return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
}

function showCalculationProcess(x1, y1, x2, y2) {
    var dx = x2 - x1;
    var dy = y2 - y1;
    var length = calculateLength(x1, y1, x2, y2).toFixed(2);

    let x1String = x1 < 0 ? `(${x1})` : x1;
    let y1String = y1 < 0 ? `(${y1})` : y1;

    let calcProcessString = `<center><p>\\( d = \\sqrt{(${x2}-${x1String})^2 + (${y2}-${y1String})^2} \\)</p></center><br>`;

    let dxString = dx < 0 ? `(${dx})` : dx;
    let dyString = dy < 0 ? `(${dy})` : dy;

    let dxSquared = dx ** 2;
    let dySquared = dy ** 2;

    let calcProcessString2 = `<center><p>\\( d = \\sqrt{${dxString}^2 + ${dyString}^2} \\)</p></center><br>`;
    let calcProcessString3 = `<center><p> \\( d = \\sqrt{${dxSquared + dySquared}} \\)</p></center><br>`;
    let calcProcessString4 = `<center><p> \\( d = ${length} \\)</p></center>`;

    document.getElementById("calculation-process").innerHTML = calcProcessString + calcProcessString2 + calcProcessString3 + calcProcessString4;

    MathJax.Hub.Queue(["Typeset", MathJax.Hub]);
}

