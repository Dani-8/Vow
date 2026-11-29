import React, { useState, useEffect } from 'react';
import { Task, TaskMap, TaskMapNode, MapAccentColor } from '../../../types';
import { getNodeDynamicStatusAndProgress } from '../../../utils/subtaskStorage';
