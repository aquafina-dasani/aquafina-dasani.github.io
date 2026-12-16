// ---------- GIFT CONTENT ----------
// ADD a gift:    copy a whole { ... } block, paste it after the last one, edit it.
// REMOVE a gift: delete its whole { ... } block.  Keep a comma between blocks.
// The boxes lay themselves out, so any number works (about 3 to 8 looks best).
//
//   label:   small text under the box ("Open me first"). Can be "".
//   name:    big title shown when she opens it.
//   message: the note shown under the title.
//   image:   the PNG that comes out of the box.
//   pixel:   true for pixel art (keeps it crisp), otherwise leave it out.
//   color:   box color.   ribbon: ribbon and bow color.

const GIFTS = [
    {
        label: "",
        name: "CROCS!!!",
        message: "I have a matching pair too!",
        image: "gifts/gift1.png",
        color: "#3337ab",
        ribbon: "#ffffff"
    },
    {
        label: "",
        name: "Mazda CX5!!!!!!!",
        message: "Put it in your actual Mazda CX5 and also compare how the proportions and stuff look",
        image: "gifts/gift2.png",
        color: "#d32121",
        ribbon: "#ffffff"
    },
    {
        label: "",
        name: "CHICKEN PLUSHIE!!!",
        message: "This chicken is so soft :))",
        image: "gifts/gift3.png",
        pixel: true,
        color: "#39774d",
        ribbon: "#ffff21"
    },
    {
        label: "",
        name: "BUMPKIN CHICKEN!!!!",
        message: "Bumpkin.",
        image: "gifts/gift4.png",
        pixel: true,
        color: "#6578d8",
        ribbon: "#5fc5ca"
    },
    {
        label: "",
        name: "CLEAR CHICKEN WATER BOTTLE",
        message: "It's nice and small and it also has a keychain hook thing heh. You can use it for cold and hot water.",
        image: "gifts/gift5.png",
        pixel: true,
        color: "#b53939",
        ribbon: "#7c91dc"
    }
];

const GIFT_INTRO = "Pick a box. Any order you like.";
const GIFT_DONE = "That's everything. Happy birthday!";