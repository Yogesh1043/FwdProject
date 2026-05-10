function loadImage(src)
{
    return new Promise((resolve, reject) =>
    {
        const img = new Image();

        img.src = src;

        img.onload = () => resolve(img);

        img.onerror = () =>
        {
            reject(src);
        };
    });
}

const confirmButton = document.getElementById("confirm-button");

if (confirmButton)
{
    confirmButton.onclick = async function (e)
    {
        e.preventDefault();

        const confirmation = confirm("Do you want to confirm your booking?");

        if (!confirmation)
        {
            alert("Booking Cancelled");
            return;
        }

        const checkIn = document.getElementById("check-in").value;

        const checkOut = document.getElementById("check-out").value;

        const roomSelect = document.getElementById("room-selection");

        const roomValue = roomSelect.value;

        const guests = document.getElementById("guests").value;

        if (!checkIn || !checkOut || !roomValue || !guests)
        {
            alert("Please fill all required fields!");
            return;
        }

        const roomData =
        {
            palace:
            {
                name: "Palace Room",
                price: 24000
            },

            historic:
            {
                name: "Historic Suite",
                price: 30000
            },

            royal:
            {
                name: "Royal Suite",
                price: 45000
            },

            maharani:
            {
                name: "Maharani Suite",
                price: 56000
            },

            maharaja:
            {
                name: "Maharaja Suite",
                price: 70000
            }
        };

        const selectedRoom = roomData[roomValue];

        const roomName = selectedRoom.name;

        const pricePerNight = selectedRoom.price;

        const checkInDate = new Date(checkIn);

        const checkOutDate = new Date(checkOut);

        const nights =
            (checkOutDate - checkInDate) / (1000 * 60 * 60 * 24);

        if (nights <= 0)
        {
            alert("Check-out date must be after check-in date!");
            return;
        }

        const subtotal = nights * pricePerNight;

        const gst = subtotal * 0.18;

        const grandTotal = subtotal + gst;

        const { jsPDF } = window.jspdf;

        const doc = new jsPDF();

        try
        {
            const [logo, signature, stamp] = await Promise.all([
                loadImage("logo.jpg"),
                loadImage("sign.png"),
                loadImage("stamp.png")
            ]);

            doc.setDrawColor(80);

            doc.rect(10, 10, 190, 277);

            doc.addImage(logo, "JPEG", 80, 12, 50, 28);

            doc.setFont("Times", "Bold");

            doc.setFontSize(24);

            doc.text("VAYU MAHAL", 105, 48, null, null, "center");

            doc.setFont("Times", "Italic");

            doc.setFontSize(13);

            doc.text(
                "The Luxury Heritage Hotel",
                105,
                56,
                null,
                null,
                "center"
            );

            const today = new Date().toLocaleDateString();

            const invoiceNumber =
                "VM-" + Math.floor(Math.random() * 10000);

            doc.setFont("Times", "Italic");

            doc.setFontSize(10);

            doc.text(`Invoice No: ${invoiceNumber}`, 20, 60);

            doc.text(`Date: ${today}`, 150, 60);

            doc.line(20, 65, 190, 65);

            doc.setFont("Times", "Bold");

            doc.setFontSize(15);

            doc.text("BOOKING DETAILS", 20, 78);

            doc.setFont("Times", "Normal");

            doc.setFontSize(12);

            doc.text(`Check-in Date: ${checkIn}`, 20, 92);

            doc.text(`Check-out Date: ${checkOut}`, 20, 104);

            doc.text(`Guests: ${guests}`, 20, 116);

            doc.setFont("Times", "Bold");

            doc.setFontSize(15);

            doc.text("ROOM DETAILS", 20, 135);

            doc.setFont("Times", "Normal");

            doc.setFontSize(12);

            doc.text(`Room Type: ${roomName}`, 20, 148);

            doc.text(`Price Per Night: INR ${pricePerNight}`, 20, 160);

            doc.text(`Total Nights: ${nights}`, 20, 172);

            doc.line(20, 182, 190, 182);

            doc.setFillColor(244, 239, 230);

            doc.rect(15, 190, 180, 35, "F");

            doc.setFont("Times", "Normal");

            doc.setFontSize(12);

            doc.text(`Subtotal: INR ${subtotal}`, 20, 204);

            doc.text(`GST (18%): INR ${gst.toFixed(2)}`, 20, 216);

            doc.setFont("Times", "Bold");

            doc.setFontSize(17);

            doc.text(
                `Grand Total: INR ${grandTotal.toFixed(2)}`,
                108,
                210
            );

            doc.addImage(signature, "PNG", 135, 230, 40, 18);

            doc.line(130, 252, 180, 252);

            doc.setFont("Times", "Italic");

            doc.setFontSize(10);

            doc.text("Authorized Signature", 138, 258);

            doc.setGState(
                new doc.GState({
                    opacity: 0.20
                })
            );

            doc.addImage(stamp, "PNG", 68, 195, 70, 70);

            doc.setGState(
                new doc.GState({
                    opacity: 1
                })
            );

            doc.setFont("Times", "Italic");

            doc.setFontSize(10);

            doc.text(
                "Thank you for choosing Vayu Mahal.",
                105,
                272,
                null,
                null,
                "center"
            );

            doc.text(
                "We wish you a royal and memorable stay.",
                105,
                278,
                null,
                null,
                "center"
            );

            doc.save("VayuMahal_Receipt.pdf");

            alert(
                "Booking Confirmed Successfully!\nReceipt Downloaded."
            );
        }
        catch (error)
        {
            console.error(error);

            alert(
                "Error loading images. Please check image paths."
            );
        }
    };
}