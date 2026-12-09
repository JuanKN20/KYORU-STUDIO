import type { ServiceDiscipline } from '../data/servicesEditorial';

export function DisciplineGraphic({ discipline }: { discipline: ServiceDiscipline }) {
  let drawing;
  switch (discipline) {
    case 'digital':
      drawing = <>
        <path className="services-art-underlay" d="M44 20H304V154M16 47V182H276M56 86V133M66 89H135M66 103H123M66 117H117" />
        <path d="M30 32H290V169H30ZM30 57H290M53 44H60M69 44H76M85 44H92M50 78H145V142H50ZM164 80H266M164 97H246M164 114H225" />
        <g className="services-art-move"><path d="M157 125H213V151H157Z" fill="var(--services-art-signal)" stroke="none" /><path d="M229 147L242 177L247 165L259 160Z" fill="currentColor" /></g>
      </>;
      break;
    case 'design':
      drawing = <>
        <path d="M56 20H264M56 72H264M56 124H264M56 176H264M56 20V176M108 20V176M160 20V176M212 20V176M264 20V176" opacity=".38" />
        <path d="M109 150V46H213Z" /><circle cx="160" cy="98" r="48" />
        <path className="services-art-move" d="M160 46L212 98L160 150L108 98Z" fill="var(--services-art-accent)" stroke="none" />
      </>;
      break;
    case 'illustration':
      drawing = <>
        <path d="M44 26H188L165 103H44ZM201 26H276V103H178ZM44 116H276V169H44Z" />
        <path d="M54 92L110 39M73 92L126 39M93 92L145 39M112 92L166 39M74 157L130 128M108 157L164 128M140 157L196 128M174 157L231 128" opacity=".48" />
        <path className="services-art-move" d="M225 43L247 65L225 87L203 65Z" fill="var(--services-art-signal)" stroke="none" />
      </>;
      break;
    case '3d':
      drawing = <>
        <path d="M29 153H291M51 170H269M160 36V188M59 150L160 194L261 150M82 130L160 163L239 130" opacity=".45" />
        <g className="services-art-move"><path d="M160 20L237 59V137L160 176L83 137V59ZM83 59L160 98L237 59M160 98V176M83 137L160 98L237 137M160 20V98M122 40L199 79V157M198 40L121 79V157M83 98L160 137L237 98" /></g>
      </>;
      break;
    case 'motion':
      drawing = <>
        <path d="M26 99H294M55 124V146M105 124V146M155 124V146M205 124V146M255 124V146M55 146H255" opacity=".5" />
        <circle cx="55" cy="99" r="13" opacity=".4" /><circle cx="105" cy="99" r="20" opacity=".52" />
        <circle cx="155" cy="99" r="26" opacity=".68" /><circle cx="205" cy="99" r="32" opacity=".82" />
        <circle className="services-art-move" cx="255" cy="99" r="37" fill="var(--services-art-signal)" stroke="none" />
      </>;
      break;
    case 'games':
      drawing = <>
        <path d="M43 120L160 55L277 120L160 184ZM82 142L199 77M121 163L238 98M82 98L199 163M121 77L238 142M160 55V27" opacity=".62" />
        <path d="M221 120L239 110L257 120L239 130Z" fill="var(--services-art-accent)" stroke="none" />
        <path d="M121 141L160 120L199 141L239 120" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="121" cy="141" r="4" fill="var(--services-art-accent)" />
        <circle className="services-art-move" cx="160" cy="120" r="5" fill="var(--services-art-signal)" />
      </>;
      break;
  }
  const frame = discipline === 'motion' ? '22 14 276 172' : '0 0 320 200';
  return <svg className="kyoru-services__drawing" viewBox={frame} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" focusable="false">{drawing}</svg>;
}
