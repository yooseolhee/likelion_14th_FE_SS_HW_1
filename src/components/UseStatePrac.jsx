import { useState } from "react";

function UseStatePrac() {
  // TODO 1. likelion 상태를 만들어주세요.

  const [likelion, setLikelion] = useState(true);

  return (
    <div>
      {likelion ? (<div>멋사 안녕</div>) : (<div>누구세요</div>)}

      {/* TODO 3. 버튼을 클릭하면 likelion 상태가 반대로 바뀌도록 해주세요. */}
      <button onClick={()=>{setLikelion(!likelion)}}>상태 변경</button>
    </div>
  );
}

export default UseStatePrac;
