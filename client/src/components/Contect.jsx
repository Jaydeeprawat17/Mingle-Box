import Avatar from "./Avatar";

const Contect = ({ id, username, onClick, selected, online }) => {
  return (
    <div
      key={id}
      onClick={() => onClick(id)}
      className={
        "flex items-center gap-2 border-b border-gray-100 cursor-pointer hover:bg-blue-50 transition-all duration-200 ease-in-out" +
        (selected ? " bg-blue-100" : "")
      }
    >
      {selected && <div className="w-1 h-12 bg-blue-500 rounded-r-md"></div>}
      <div className="flex items-center py-2 pl-4 gap-2">
        <Avatar online={online} userId={id} username={username} />
        <span className={online ? " text-gray-800" : "text-gray-500"}>
          {username}
        </span>
      </div>
    </div>
  );
};

export default Contect;


[
  {
      "id": "1",
      "data": [
          {
              "id": 6,
              "timestamp": 1568550058964,
              "diagnosis": {
                  "id": 3,
                  "name": "Pulmonary embolism",
                  "severity": 4
              },
              "vitals": {
                  "bloodPressureDiastole": 155,
                  "bloodPressureSystole": 90,
                  "pulse": 130,
                  "breathingRate": 29,
                  "bodyTemperature": 99.2
              },
              "doctor": {
                  "id": 2,
                  "name": "Dr Arnold Bullock"
              },
              "userId": 1,
              "userName": "John Oliver",
              "userDob": "02-01-1986",
              "meta": {
                  "height": 168,
                  "weight": 173
              }
          },
          {
          
              "id": 7,
              "timestamp": 1564691138999,
              "diagnosis": {
                  "id": 3,
                  "name": "Pulmonary embolism",
                  "severity": 4
              },
              "vitals": {
                  "bloodPressureDiastole": 147,
                  "bloodPressureSystole": 100,
                  "pulse": 138,
                  "breathingRate": 25,
                  "bodyTemperature": 100
              },
              "doctor": {
                  "id": 3,
                  "name": "Dr Pilar Cristancho"
              },
              "userId": 1,
              "userName": "John Oliver",
              "userDob": "02-01-1986",
              "meta": {
                  "height": 168,
                  "weight": 196
              }
            }
        
      ]
  },
 
  {
      "id": "2",
      "data": [
          {
              "id": 6,
              "timestamp": 1568550058964,
              "diagnosis": {
                  "id": 3,
                  "name": "Pulmonary embolism",
                  "severity": 4
              },
              "vitals": {
                  "bloodPressureDiastole": 155,
                  "bloodPressureSystole": 90,
                  "pulse": 130,
                  "breathingRate": 29,
                  "bodyTemperature": 99.2
              },
              "doctor": {
                  "id": 2,
                  "name": "Dr Arnold Bullock"
              },
              "userId": 1,
              "userName": "John Oliver",
              "userDob": "02-01-1986",
              "meta": {
                  "height": 168,
                  "weight": 173
              }
          },
          {
              "id": 7,
              "timestamp": 1564691138999,
              "diagnosis": {
                  "id": 3,
                  "name": "Pulmonary embolism",
                  "severity": 4
              },
              "vitals": {
                  "bloodPressureDiastole": 147,
                  "bloodPressureSystole": 100,
                  "pulse": 138,
                  "breathingRate": 25,
                  "bodyTemperature": 100
              },
              "doctor": {
                  "id": 3,
                  "name": "Dr Pilar Cristancho"
              },
              "userId": 1,
              "userName": "John Oliver",
              "userDob": "02-01-1986",
              "meta": {
                  "height": 168,
                  "weight": 196
              }
            }
        
      ]
  },
 

]