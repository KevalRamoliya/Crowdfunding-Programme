import React, { useState, useEffectx } from 'react'

const PupUp = ({ setOpenModel, donate, donateFunction, getDonations }) => {
  const [amount, setAmount] = useState("");
  const [allDonationData, setallDonationData] = useState();

  const createDination = async () => {
    try {
      const data = await donateFunction(donate.pId, amount);
      console.log(data, "this is pupup data");
    } catch (error) {
      console.log(erro);
    }
  };

  useEffect(() => {
    const donationsListData = getDonations(donate.pId);
    return async () => {
      const donationData = await donationsListData;
      setallDonationData(donationData);
    };
  }, []);

  return (
    <>
      <div class='justify-center items-center flex overflow-x-hidden
      overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none'>
        <div class="relative w-auto my-6 mx-auto max-w-3xl">

          {/* content */}

          <div class="border-0 rounded-lg shadow-lg relative flex flex-col w-full
        bg-white outline-none focus:outline-none">


            {/* header */}

            <div class="flex items-start justify-between p-5 border-b border-solid
            border-slate-200 rounded-t">
              <h3 class="text-3xl font-semibold">{donate.title}</h3>
              <button class="p-1 ml-auto bg-transparent border-0 text-black opacity-5
              float-right text-3xl leading-none font-semibold outline-none
              focus:outline-none"
                onClick={() => setOpenModel(false)}
              >
                <span className='bg-transparent text-black opacity-5 h-6 w-6
                text-2xl block outline-none focus:outline-none'>
                  ⌛
                </span>
              </button>
            </div>

            {/* body */}

            <div class="relative p-6 flex-auto">

              <p class="my- text-slate-500 text-lg leading-relaxed">
                {donate.description}
              </p>

              <input
                onChange={(e) => setAmount(e.target.value)}
                placeholder='amount'
                required
                type="text"
                class="flex-grow w-full h-12 px-4 mb-2 transition duration-200
                bg-white border border-gray-300 rounded shadow-sm appearance-none
                focus:border-deep-purple-accent-400 focus:outline-none
                focus:shadow-outline"
                id='firstName'
                name='firstName'
              />
              {allDonationData?.map((donate, i) => (
                <p class="my-4 text-slate-500 text-lg leading-relaxed">
                  {i + 1}: {donate.donation} {""}
                  {donate.donator.slice(0, 35)}
                </p>
              ))}
            </div>

            {/* Footer */}

            <div class="flex items-center justify-end p-6 border-t border-solid 
            border-slate-200 rounded-b">

              <button
                class="text-red-500 background-transparent font-bold uppercase px-6
                py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear
                transition-all duration-150"
                type='button'
                onClick={() => setOpenModel(false)}
              >
                Close
              </button>

              <button
                class=" background text-white font-bold active:bg-emerald-600 uppercase px-6
                py-3 text-sm rounded shadow outline-none  hover:shadow-lg focus:outline-none mr-1 mb-1 ease-linear
                transition-all duration-150"
                type='button'
                onClick={() => createDination()}
              >
                Donate
              </button>

            </div>

          </div>
        </div>
      </div>

      <div class="opacity-25 fixed inset-0 z-40 bg-black"></div>
    </>
  );
};

export default PupUp
