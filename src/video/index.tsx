import { Composition, registerRoot } from 'remotion'
import '../index.css'
import { TEMPLATES } from '../landing/catalog'
import { buildScene } from '../landing/scene'
import { AlbumKenangan } from './album-kenangan/AlbumKenangan'
import { NatalSunyi } from './natal-sunyi/NatalSunyi'
import { POSTER } from './poster-lirik/config'
import { PosterLirik } from './poster-lirik/PosterLirik'

registerRoot(() => (
  <>
    {TEMPLATES.map(({ id }) => {
      const scene = buildScene(id, [])
      const shared = { ...POSTER, id, durationInFrames: Math.round(scene.seconds * POSTER.fps) }
      if (scene.kind === 'poster') return <Composition key={id} {...shared} component={PosterLirik} defaultProps={scene.props} />
      if (scene.kind === 'natal') return <Composition key={id} {...shared} component={NatalSunyi} defaultProps={scene.props} />
      return <Composition key={id} {...shared} component={AlbumKenangan} defaultProps={scene.props} />
    })}
  </>
))
