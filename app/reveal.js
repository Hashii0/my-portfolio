'use client';

import {motion, useReducedMotion} from 'motion/react';

const hidden = {opacity: 0, y: 44};
const visible = {opacity: 1, y: 0};
const viewport = {once: true, margin: '0px 0px -40px 0px'};

export default function Reveal({children, className = '', delay = 0}) {
  const reduceMotion = useReducedMotion();

  return <motion.div
    className={`reveal ${className}`}
    initial={reduceMotion ? false : hidden}
    whileInView={visible}
    viewport={viewport}
    transition={{duration: reduceMotion ? 0 : 0.8, delay: reduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1]}}
  >{children}</motion.div>;
}
