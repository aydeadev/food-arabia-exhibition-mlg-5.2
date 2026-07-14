#!/bin/bash
# Sequential image generation to avoid rate limits
# Supported sizes that work: 1024x1024, 1344x768, 1152x864, 864x1152, 768x1344, 720x1440

generate() {
  local prompt="$1"
  local size="$2"
  local output="$3"
  if [ -f "$output" ] && [ $(stat -c%s "$output" 2>/dev/null || echo 0) -gt 10000 ]; then
    echo "SKIP (exists): $output"
    return 0
  fi
  echo "Generating: $output ($size)"
  local attempt=0
  while [ $attempt -lt 4 ]; do
    z-ai image -p "$prompt" -s "$size" -o "$output" > "/tmp/$(basename $output).log" 2>&1
    if [ -f "$output" ] && [ $(stat -c%s "$output" 2>/dev/null || echo 0) -gt 10000 ]; then
      echo "  OK: $output"
      return 0
    fi
    attempt=$((attempt+1))
    echo "  Retry $attempt for $output..."
    sleep 8
  done
  echo "  FAILED: $output"
  return 1
}

cd /home/z/my-project

# 1. Hero — exhibition hall
generate "Wide cinematic photograph of a large modern international food trade exhibition hall interior, busy professional B2B atmosphere, exhibitor booths displaying food products, diverse business professionals in business attire networking and examining products, warm professional lighting, shallow depth of field, premium editorial photography, no text, no logos, no watermark" "1344x768" "public/images/hero-exhibition.png"

sleep 5

# 2. Venue — convention center
generate "Photograph of a modern exhibition venue exterior at golden hour, large glass convention center building with Middle Eastern modern architecture, blue sky, palms, professional architectural photography, no text, no logos" "1344x768" "public/images/venue.png"

sleep 5

# 3. Event film — conference stage
generate "Cinematic wide shot of a food industry conference stage with a speaker presenting to a large attentive audience in a modern auditorium, dramatic stage lighting, blue and warm tones, professional conference photography, no text, no logos" "1344x768" "public/images/event-film.png"

sleep 5

# 4-6. News images (square)
generate "Professional photograph of a trade exhibition stand booking desk with brochures and a representative, warm professional lighting, B2B exhibition context, no text, no logos" "1024x1024" "public/images/news/news-1.png"

sleep 5

generate "Professional photograph of a modern conference auditorium with rows of seats and a presentation screen, blue ambient lighting, business event context, no text, no logos" "1024x1024" "public/images/news/news-2.png"

sleep 5

generate "Professional photograph of shipping containers and global food trade logistics at a port, aerial view, golden hour, representing international food supply chain, no text, no logos" "1024x1024" "public/images/news/news-3.png"

sleep 5

# 7-12. Experience images (square)
generate "Professional conference speaker on stage with microphone, large screen behind, audience in soft focus, business event, warm lighting, no text, no logos" "1024x1024" "public/images/experiences/conference.png"

sleep 5

generate "Chef performing live cooking demonstration at a food exhibition booth, fresh ingredients, audience watching, professional food show photography, no text, no logos" "1024x1024" "public/images/experiences/demonstrations.png"

sleep 5

generate "Two business professionals shaking hands at a B2B meeting table in a modern exhibition lounge, documents and coffee on table, warm natural light, professional photography, no text, no logos" "1024x1024" "public/images/experiences/matchmaking.png"

sleep 5

generate "New food product on a display pedestal at a product launch event, spotlight, modern minimal exhibition setting, premium product photography, no text, no logos" "1024x1024" "public/images/experiences/launches.png"

sleep 5

generate "Innovative food tech products and smart packaging on display at an innovation showcase, modern museum-like presentation, soft museum lighting, no text, no logos" "1024x1024" "public/images/experiences/innovation.png"

sleep 5

generate "Row of international national flags at a trade exhibition entrance, professional expo setting, golden hour, no text, no logos" "1024x1024" "public/images/experiences/pavilions.png"

echo "=== ALL IMAGE GENERATION COMPLETE ==="
ls -la public/images/ public/images/experiences/ public/images/news/ 2>/dev/null
