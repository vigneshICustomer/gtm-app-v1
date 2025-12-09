import React, { useEffect } from 'react';
import ModelsNavbar from './ModelsNavbar';
import { activeCreateModelStepAtom } from '../../../../store/atoms/ModelAtoms';
import { useRecoilValue } from 'recoil';
import ModelSource from './create/ModelSource';
import ModelDefinition from './create/ModelDefinition';
import FinalizeModel from './create/ModelFinalize';

const CreateModel = () => {
  const activeCreateModelStep = useRecoilValue(activeCreateModelStepAtom)
  const mapper = [
    <ModelSource/>,
    <ModelDefinition/>,
    <FinalizeModel/>
  ];
  useEffect(() => {
    console.log({activeCreateModelStep});
  }, [activeCreateModelStep])
  return (
    <div>
      <ModelsNavbar/>
      {mapper[activeCreateModelStep]}
    </div>
  );
}

export default CreateModel;
