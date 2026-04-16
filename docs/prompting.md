# Prompting Guide for Seedance 2.0

Seedance 2.0 is **cinematography-aware**. The more you describe the shot like a film crew would, the better the output.

## Prompt template

```
[Shot type] of [subject] [action] in [environment],
[lighting], [mood/style], [camera movement], [audio cue].
```

## Shot types

`extreme close-up`, `close-up`, `medium shot`, `wide shot`, `establishing shot`, `aerial shot`, `POV`, `over-the-shoulder`, `dutch angle`, `tracking shot`, `drone shot`.

## Camera movement

`slow dolly in`, `dolly out`, `whip pan`, `crane rise`, `crane fall`, `handheld follow`, `orbit`, `rack focus`, `push-in`, `pullback`.

## Lighting

`golden hour`, `blue hour`, `volumetric god rays`, `neon lighting`, `hard rim light`, `soft window light`, `practical lighting`, `moonlight`.

## Audio cues

Seedance 2.0 generates **native audio**. Mention what you want:

- `ambient city traffic`
- `birdsong and wind through trees`
- `distant thunder and rain hitting windows`
- `jazz music in the background`
- `footsteps on gravel`

For **lip-synced speech**, quote the line and describe the speaker's emotion:

```
Medium close-up of a tired detective in a rainy alley, saying "I knew you'd come back," with quiet resignation, neon-soaked cinematic lighting.
```

## Multi-shot prompts

Seedance 2.0 supports **multi-shot editing** in a single clip. Use `cut to`:

```
Establishing drone shot of an alpine lake at sunrise, cut to a hiker sipping coffee by the shore, cut to a hawk taking flight overhead. Ambient birdsong and gentle wind.
```

## Reference-to-video prompts

When using the [reference-to-video endpoint](https://fal.ai/models/bytedance/seedance-2.0/reference-to-video), name your references in the prompt:

- `@Image1`, `@Image2`, ... for images
- `@Video1`, `@Video2`, `@Video3` for videos
- `@Audio1`, `@Audio2`, `@Audio3` for audio

Example:

```
The character in @Image1 dances in the style of @Video1, with the vocal performance from @Audio1, neon nightclub setting, crane rise ending on the ceiling.
```

## Negative patterns to avoid

- **Vague prompts** like `a cool video` produce bland generics.
- **Contradicting motion** like `still close-up tracking aerial drone shot` confuses the model.
- **Overstuffed prompts** (>500 words) dilute intent. Aim for 2–4 sentences of dense, specific description.
