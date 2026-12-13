'use client';

import {useState} from 'react';
import Image from 'next/image';
import SoftwareTools from '../../software-tools';

/**
 * Interactive point-wise process breakdown with a background-removed cutout visual.
 */
export default function ProcessBreakdown({heading, steps, image, title}) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="process-breakdown-block">
      {heading && <h3 className="process-subheading">{heading}</h3>}
      <div className="process-breakdown">
      <div className="process-steps" role="list" aria-label={title + ' process steps'}>
        {steps.map((step, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={step.title}
              type="button"
              role="listitem"
              className={isActive ? 'process-step is-active' : 'process-step'}
              aria-expanded={isActive}
              onClick={() => setActiveIndex(index)}
            >
              <span className="process-step-head">
                <span className="process-step-index">{String(index + 1).padStart(2, '0')}</span>
                <span className="process-step-title">{step.title}</span>
                {step.tools && <SoftwareTools tools={step.tools} compact className="process-step-tools"/>}
              </span>
              {isActive && <span className="process-step-body">{step.text}</span>}
            </button>
          );
        })}
      </div>
      {image && (
        <div className="process-cutout">
          <Image
            src={image}
            width={942}
            height={844}
            sizes="(max-width: 900px) 96vw, 48vw"
            alt={title + ' garment, cloth simulation, and accessory breakdown'}
          />
        </div>
      )}
      </div>
    </div>
  );
}
