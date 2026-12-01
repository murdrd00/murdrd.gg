import Cocoa

// Draws every plant at every stage with Touchbar Claude's own code, for the site's planting toy.
// One row per kind of plant, one column per stage (sprout ... in bloom). Run tools/plant.sh.

let out = URL(fileURLWithPath: CommandLine.arguments[1])
let scale = 8, barW = 300, barH = 30
let cropX = 58, cropW = 25                       // points: where the pot stands, clear of Clawd
let growth: [Double] = [0, 0.1, 0.3, 0.5, 0.75, 1]
let kinds = PlantTracker.speciesCount

let cw = cropW * scale, ch = barH * scale
let sheet = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: cw * growth.count, pixelsHigh: ch * kinds, bitsPerSample: 8,
                             samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB,
                             bytesPerRow: 0, bitsPerPixel: 0)!
let target = NSGraphicsContext(bitmapImageRep: sheet)!.cgContext
Renderer.animatePlantIn = false

for kind in 0..<kinds {
    for (stage, g) in growth.enumerated() { autoreleasepool {
        var s = Scene(mood: .idle, t: 0, title: "", subtitle: "")
        s.hour = 14; s.plantSpecies = kind; s.plantGrowth = g
        idlePreviewAct = .watch; idlePreviewWalk = nil
        let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: barW * scale, pixelsHigh: ch, bitsPerSample: 8,
                                   samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB,
                                   bytesPerRow: 0, bitsPerPixel: 0)!
        let c = NSGraphicsContext(bitmapImageRep: rep)!.cgContext      // left see-through: no black bar behind
        c.translateBy(x: 0, y: CGFloat(ch)); c.scaleBy(x: CGFloat(scale), y: -CGFloat(scale))
        NSGraphicsContext.current = NSGraphicsContext(cgContext: c, flipped: true)
        c.interpolationQuality = .none
        Renderer.draw(c, bounds: CGRect(x: 0, y: 0, width: barW, height: barH), scene: s, compact: false)
        NSGraphicsContext.current = nil
        let crop = rep.cgImage!.cropping(to: CGRect(x: cropX * scale, y: 0, width: cw, height: ch))!
        target.draw(crop, in: CGRect(x: stage * cw, y: (kinds - 1 - kind) * ch, width: cw, height: ch))
    } }
}
try! sheet.representation(using: .png, properties: [:])!.write(to: out.appendingPathComponent("plants.png"))
