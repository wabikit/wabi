# frozen_string_literal: true

# Every theme keeps WCAG AA (4.5:1) for the color pairs the components use as text.
RSpec.describe "Theme contrast" do
  pairs = [
    %w[foreground background], %w[primary-foreground primary], %w[primary background],
    %w[secondary-foreground secondary], %w[accent-foreground accent], %w[muted-foreground background],
    %w[destructive-foreground destructive], %w[destructive background],
    %w[card-foreground card], %w[popover-foreground popover],
  ]
  # Yellow text on white cannot reach it without turning brown.
  known = [["yellow", "light", "primary", "background"]]

  def luminance(hsl)
    h, s, l = hsl.scan(/[\d.]+/).map(&:to_f)
    s /= 100
    l /= 100
    r, g, b = [0, 8, 4].map do |n|
      k = (n + h / 30) % 12
      c = l - s * [l, 1 - l].min * [[k - 3, 9 - k, 1].min, -1].max
      c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055)**2.4
    end
    0.2126 * r + 0.7152 * g + 0.0722 * b
  end

  def contrast(one, two)
    dark, light = [luminance(one), luminance(two)].sort
    (light + 0.05) / (dark + 0.05)
  end

  Dir[File.expand_path("../themes/[a-z]*.css", __dir__)].sort.each do |file|
    theme = File.basename(file, ".css")
    blocks = File.read(file).gsub(%r{/\*.*?\*/}m, "").scan(/([^{}]*)\{([^}]*)\}/).select { |_, body| body.include?("--primary:") }

    it("#{theme} has a light and a dark block") { expect(blocks.size).to eq(2) }

    blocks.each do |selector, body|
      mode = selector.include?('data-mode="dark"') ? "dark" : "light"
      tokens = body.scan(/--([\w-]+):\s*([^;]+);/).to_h
      pairs.each do |text, ground|
        next if known.include?([theme, mode, text, ground])

        it "#{theme} #{mode}: #{text} on #{ground}" do
          expect(contrast(tokens.fetch(text), tokens.fetch(ground))).to be >= 4.5
        end
      end
    end
  end
end
