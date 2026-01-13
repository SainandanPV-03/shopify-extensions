import '@shopify/ui-extensions/preact';
import {render} from 'preact';
import {useState} from 'preact/hooks';
import {
  useApplyAttributeChange,
  useAttributes,
} from '@shopify/ui-extensions/checkout/preact';


export default function () {
  render(<Extension />, document.body);
}

function Extension() {
  const {
    target: {value: deliveryGroupList},
  } = shopify;

  const [checked, setChecked] = useState(false);


  const applyAttributeChange = useApplyAttributeChange();
  const attributes = useAttributes();

  const ATTRIBUTE_KEY = 'Delivery Instructions';

  
  const existingValue =
    attributes.find((attr) => attr.key === ATTRIBUTE_KEY)?.value || '';

  if (!deliveryGroupList || deliveryGroupList.groupType !== 'oneTimePurchase') {
    return null;
  }

  return (
    <s-stack gap="base">
      <s-checkbox
        checked={checked}
        onChange={() => setChecked(!checked)}
        label="Add delivery instructions"
      />

      {checked && (
        <s-text-area
          label="Eg: Leave at front office"
          rows={3}
          value={existingValue}
          onChange={(event) => {
             console.log('ATTRIBUTE WRITE', event.target.value);
            applyAttributeChange({
              
              type: 'updateAttribute',
              key: ATTRIBUTE_KEY,
              value: event.target.value,
            });
          }}
        />
      )}
    </s-stack>
  );
}
