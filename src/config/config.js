import {config as conf} from 'dotenv';
conf();
const _config = {
  port : ProcessingInstruction.env.PORT,
};

export default config = Object.freeze(_config);