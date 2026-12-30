import clsx from 'clsx';
import { findTexture } from './textures';

interface TextureProps {
  name: string;
  className: string;
  alt?: string;
}

export function Texture({ name, className, alt = '' }: TextureProps) {
  return <img className={clsx('pixelated max-w-none', className)} src={findTexture(name)} alt={alt} />;
}
