import Cocoa

// Draws the Touch Bar for the site with Touchbar Claude's own drawing code, so Clawd moves
// exactly as he does in the app. Run tools/clawd.sh to remake assets/clawd-*.png.

let out = URL(fileURLWithPath: CommandLine.arguments[1])
let scale = 4, fps = 12.0, perState = 36, cols = 12
let barW = 300, barH = 30, split = 79          // points; Clawd and his props stay left of the split

let states: [(Mood, String, String)] = [(.working, "Read", "Reading main.swift"), (.working, "Grep", "Searching for drawLamp"),
    (.working, "Edit", "Editing Mascot.swift"), (.working, "Bash", "Running the tests"),
    (.waiting, "", "Needs you"), (.done, "", "Done!"),
    (.idle, "", ""), (.idle, "", ""), (.idle, "", ""), (.idle, "", ""), (.idle, "", "")]
let acts: [IdleAct] = [.juggle, .coffee, .dance, .shades, .bubbles]      // the last five, in order

func bitmap(_ w: Int, _ h: Int) -> NSBitmapImageRep {
    NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: w, pixelsHigh: h, bitsPerSample: 8, samplesPerPixel: 4,
                     hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
}

func frame(_ i: Int, _ f: Int) -> CGImage {
    let (mood, tool, words) = states[i]
    let t = Double(f) / fps
    var s = Scene(mood: mood, t: mood == .working ? 1 + t : t, title: mood == .working ? "" : words, subtitle: "")
    s.hour = 14; s.plantGrowth = 1
    if mood == .idle { idlePreviewAct = acts[i - 6]; idlePreviewWalk = nil; s.title = ""; s.plantSpecies = 3 }
    if mood == .working {
        s.subtitle = words + " · \(4 + Int(t))s"; s.tool = tool; s.toolT = t
        s.prevTool = i > 0 ? states[i - 1].1 : tool
    }
    if mood == .waiting { s.options = ["Yes", "No"] }
    if mood == .done { s.subtitle = "Finished in 2m 4s" }
    let rep = bitmap(barW * scale, barH * scale)
    let c = NSGraphicsContext(bitmapImageRep: rep)!.cgContext
    c.translateBy(x: 0, y: CGFloat(barH * scale)); c.scaleBy(x: CGFloat(scale), y: -CGFloat(scale))
    NSGraphicsContext.current = NSGraphicsContext(cgContext: c, flipped: true)
    c.interpolationQuality = .none
    NSColor.black.setFill(); NSRect(x: 0, y: 0, width: barW, height: barH).fill()
    Renderer.draw(c, bounds: CGRect(x: 0, y: 0, width: barW, height: barH), scene: s, compact: false)
    NSGraphicsContext.current = nil
    return rep.cgImage!
}

func save(_ name: String, _ w: Int, _ h: Int, _ paint: (CGContext) -> Void) {
    let rep = bitmap(w, h)
    let c = NSGraphicsContext(bitmapImageRep: rep)!.cgContext
    paint(c)
    try! rep.representation(using: .png, properties: [:])!.write(to: out.appendingPathComponent(name))
}

Renderer.animatePlantIn = false
let fw = split * scale, fh = barH * scale, tw = (barW - split) * scale
let rows = (states.count * perState + cols - 1) / cols
var stills: [CGImage] = []
save("clawd-frames.png", cols * fw, rows * fh) { c in
    for i in states.indices {
        for f in 0..<perState { autoreleasepool {
            let image = frame(i, f), n = i * perState + f
            c.draw(image.cropping(to: CGRect(x: 0, y: 0, width: fw, height: fh))!,
                   in: CGRect(x: (n % cols) * fw, y: (rows - 1 - n / cols) * fh, width: fw, height: fh))
            if f == perState - 1 { stills.append(image.cropping(to: CGRect(x: fw, y: 0, width: tw, height: fh))!) }
        } }
    }
}
save("clawd-text.png", tw, states.count * fh) { c in
    for (i, image) in stills.enumerated() { c.draw(image, in: CGRect(x: 0, y: (states.count - 1 - i) * fh, width: tw, height: fh)) }
}
