import React from 'react';
import {Composition} from 'remotion';
import {FatihaPartition,durationInFrames} from './video';
export const Root: React.FC = () => <Composition id="FatihaPartition" component={FatihaPartition} width={1920} height={1080} fps={30} durationInFrames={durationInFrames}/>;
